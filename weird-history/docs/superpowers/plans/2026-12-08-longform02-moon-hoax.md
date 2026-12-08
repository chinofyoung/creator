# Weird History Longform 02, "The Newspaper That Found Life on the Moon" (Great Moon Hoax): implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task by task. Steps use checkbox (`- [ ]`) syntax.

**Goal:** An ~8 minute, 16:9 (1920×1080) Weird History video about *The Sun*'s 1835 Moon Hoax. It uses the established poster style with George narrating, and ships with a thumbnail, the script and YouTube copy.

**Architecture:** Same Remotion project and same longform entry point as LF01 (`src/longform/index.ts` → `LongformRoot.tsx`). The widescreen kit in `src/longform/kit/` already exists and is reused as-is: Camera, LongformTitle, ChapterCard, LongformEndCard, Tag, PlainCard, DocStamp, PaperWide, Extruded, frame.ts. LF02 code goes in `src/longform/lf02/`, mirroring `src/longform/lf01/` (LF02.tsx, timeline.ts, beats.ts + chapters/*.ts, scenes/, parts/, Thumb.tsx). New figures go in `src/longform/figures/` under new files. Copy the audio pipeline from `episodes/lf01-poyais/scripts/` (gen_audio.py, build_timeline.py, test_build_timeline.py) to `episodes/lf02-moon-hoax/scripts/`. Copy the LF01 patterns; don't refactor LF01 into a shared framework.

**Tech stack:** Remotion 4.0.548, React 19, TypeScript, Python 3, ElevenLabs API (TTS with alignment, sound generation, music), ffmpeg. Node 22 must be first on PATH (`node -v` ≥ 22; the session default can be Node 10).

**Spec:** `docs/superpowers/specs/2026-12-08-longform-moon-hoax-design.md`. Reference build: `docs/superpowers/plans/2026-12-07-longform01-poyais.md` and its ledger `docs/superpowers/sdd-lf01/progress.md` (rulings and lessons). Style: `docs/design.md`.

## Global constraints

- **No git** (not a repo). No worktrees. Do not edit `src/Root.tsx`, `package.json`, any `src/kit/**` file, any `src/longform/kit/**` file, or anything in `src/longform/lf01/`, `episodes/lf01-poyais/`, `public/lf01/`. The only allowed change to shared longform files is adding `LF02`, `LF02Thumb` and the LF02 cast sheets to `src/longform/LongformRoot.tsx`. Existing `src/longform/figures/*` files may be imported but not changed. New figures go in new files.
- **Frame:** 1920×1080, 30 fps. Total 7:30–9:30. Don't cut script lines to hit a length, and don't pad with filler. If the cut runs under 7:30, the controller adds fact-checked context lines.
- **Palette:** `ink` from `src/kit/palette` only: paper `#f2e6c8`, brick `#b73a2b`, navy `#1d2c4d`, mustard `#e5a52e`, khaki `#9a8f56`, outline `#19151a`, skin `#efc59a`, navy2 `#2b4073`. The Moon world uses navy/navy2 night, mustard light and paper-white newsprint. No new hues. The "blue" unicorn is navy2.
- **Type:** Anton for titles and headlines, Oswald for tags and documents. Newspaper body text is fake lines (greeked bars) except the headlines, which are legible. No burned-in captions. Title-safe x 96–1824, y 54–1026, and this holds *during camera moves too*: no label may clip at the frame edge or overlap a figure at any frame of a pan (LF01 lesson).
- **Voice:** George `JBFqnCBsd6RMkjVDRZzb`, eleven_v4, stability 0.4, similarity 0.75, style 0.5, speaker boost on, speed 1.05.
- **API key:** `ELEVENLABS_API_KEY` comes from env only. Never print it. Sandbox off for network calls and renders.
- **Tone:** wry and deadpan throughout. Nobody died, so there is no sober section. Never mock the readers who believed it. The joke is on the hoax and the newspaper business.
- **Excluded:** no host, no "Why Does That Happen?", no GoAbroad.
- **Deliverables dir:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Longform/02 - Moon Hoax/`. It holds `The Newspaper That Found Life on the Moon.mp4`, `Thumbnail.png` (1280×720), `Script.md` and `YouTube copy.txt`.
- **Screenshots** go only in `docs/screenshots/`, with the prefix `lf02-`.
- **No regressions:** after every task, `npx tsc --noEmit` passes, and two md5s still match the copies the controller saved in `docs/superpowers/sdd-lf02/` before Task 3:
  - the Shorts `CastSheetEp07` still (`cast07.md5`)
  - the `LF01Thumb` still (`lf01thumb.md5`)

## Review focus

1. **Facts:** every claim matches Task 1's `FACTS.md`, and the hedges ("the story goes", "The Sun claimed") stay verbatim. Famous embellishments are presented as legend or dropped, never as fact. This covers the circulation "world record", the Yale professors, the missionary-society story and Herschel's exact words.
2. **The newspaper is the spine:** each of the six articles in Ch 2 opens on its page or headline (dated, legible), then pushes into its vision. The same masthead prop appears in the cold open, Ch 1, Ch 3, Ch 4 and the thumbnail.
3. **It must feel like a film:** every beat has motion (camera drift ≥ 3% scale or a pan). No static frame lasts longer than 4 s. Chapter cards separate the chapters.
4. **Sync:** each beat's visual starts on its VO line, using absolute timeline frames. Word-timed reveals use the ElevenLabs alignment. Nothing drifts by minute 8.
5. **Text and labels during motion:** no clipping or overlap at any frame of a pan, and no label mid-typing in a beat's mid-frame still. The ship over "BRITAIN" at 0:58, "CARIBBEAN SEA" clipped at 1:57 and the "G. M" nameplate typing on at 1:13 were all LF01 misses. Task 5's still script also renders the 15% and 85% frames of every beat.

---

## Draft script (Task 1 may change only lines it flags; it must report every change)

The TTS text is the caption text with numbers and years spelled out ("1835" → "eighteen thirty-five"). Beat IDs are `<chapter>.<n>`, and C is the cold open.

### Cold open
| ID | Line | Visual |
|---|---|---|
| C.1 | In the summer of 1835, a New York newspaper announced the greatest scientific discovery in history. | Night; a newspaper drops onto cobbles. Masthead "THE SUN", date "AUGUST 25, 1835". Push in. |
| C.2 | A giant telescope had been pointed at the Moon. And on the Moon, there was life. | Headline "GREAT ASTRONOMICAL DISCOVERIES" dissolves up into the Moon, which fills the frame. |
| C.3 | Forests. Seas. Herds of animals. Unicorns. | Quick poster cuts, one per word. |
| C.4 | And people. People with wings. | The man-bat silhouette unfolds its wings against the Moon. Hold. |
| C.5 | Thousands of New Yorkers believed it. | Crowds of readers with papers under lamp-light. |
| C.6 | None of it was true. This is the story of the newspaper that found life on the Moon, and got away with it. | DocStamp "HOAX" slams onto the paper, then camera pulls back. |
| T | (title, no VO; sting) | `LongformTitle`: "THE NEWSPAPER THAT FOUND LIFE ON THE MOON", ribbon "WEIRD HISTORY". |

### Chapter 1: THE PENNY PAPER
| ID | Line | Visual |
|---|---|---|
| 1.1 | In the 1830s, most newspapers cost six cents. That was a lot of money, and the papers were written for merchants and politicians. | 1830s New York street; a gentleman with a stiff broadsheet; price tag "6¢". Tag "NEW YORK, 1833". |
| 1.2 | Then, in 1833, a young printer named Benjamin Day started a paper that cost just one cent. He called it The Sun. | Day in his print shop; the hand press; the first masthead; "1¢" card flips over "6¢". |
| 1.3 | The Sun was cheap, it was lively, and it was full of crime, gossip and strange stories. | A collage of headline strips (fake, period-style). |
| 1.4 | Instead of waiting for subscribers, Day had boys sell it on the street, shouting the headlines. | Newsboys running and shouting; papers flying. |
| 1.5 | It worked. Within two years, The Sun was one of the most-read papers in the city. But the competition was fierce, and Day always needed a bigger story. | A circulation line climbs; rival mastheads crowd in. |
| 1.6 | Meanwhile, on the other side of the world, the most famous astronomer in Britain was at work. | Globe spins from New York to the tip of Africa. |
| 1.7 | Sir John Herschel had sailed to the Cape of Good Hope, in South Africa, to map the stars of the southern sky. | Herschel at his telescope under the southern stars, Table Mountain silhouette. Tag "CAPE OF GOOD HOPE, 1834". |
| 1.8 | He was real, he was respected, and he was very, very far away. News from South Africa took months to reach New York. | A slow sailing ship crosses the map; calendar pages flip. |
| 1.9 | Which made him perfect. | Hold on Herschel, then a tiny pencil appears over him. |

### Chapter 2: SIX ARTICLES
| ID | Line | Visual |
|---|---|---|
| 2.1 | On August 25th, 1835, The Sun printed the first article. | Page 1, dated. |
| 2.2 | It said it was reprinted from a respected Scottish science journal, and written by Herschel's assistant, a Dr Andrew Grant. | Byline "DR. ANDREW GRANT"; "EDINBURGH JOURNAL OF SCIENCE" stamp. |
| 2.3 | The journal had actually stopped publishing a few years before. And Dr Grant did not exist. | The journal cover fades out, and the Grant portrait is an empty silhouette with "?". |
| 2.4 | The first day was all about the telescope. Its main lens, the paper said, was twenty-four feet across and weighed nearly seven tons. | Telescope diagram, a giant lens with men for scale; tag "24 FT". |
| 2.5 | It was so powerful it could see objects on the Moon just eighteen inches wide. | Magnifying sweep into the lunar surface. |
| 2.6 | On the second day, the discoveries began. | Page 2, dated Aug 26. |
| 2.7 | First, dark red flowers and green rock. Then forests, and a lake of blue water with waves breaking on a beach. | Moon landscape poster; waves animate. |
| 2.8 | Then animals: brown, bison-like creatures, and a blue goat with a single horn. A unicorn. | Moon bison and unicorn graze; the unicorn turns its head. |
| 2.9 | On the third day, readers met beavers. Beavers that walked on two legs, carried their babies in their arms, and lived in huts with smoke coming out of the chimneys. | Page 3, then the biped beaver village with chimney smoke. |
| 2.10 | Which meant they had fire. | Zoom on a chimney; the smoke curls. |
| 2.11 | And then, on the fourth day, came the big one. | Page 4; the type darkens and the headline is larger. |
| 2.12 | Creatures about four feet tall, covered in short copper-coloured hair, with wings like a bat's. | Man-bat full reveal; the wings spread. |
| 2.13 | They walked upright, they seemed to talk to each other, and they waved their hands as they spoke. | Two man-bats "conversing" with gestures. |
| 2.14 | The scientists, the paper said, gave them a Latin name: Vespertilio-homo. The man-bat. | A specimen-label card "VESPERTILIO-HOMO"; DocStamp "MAN-BAT". |
| 2.15 | On the fifth day, a temple. A great building of polished blue stone, with a roof of shining gold-coloured metal. | Page 5; the sapphire temple glows. |
| 2.16 | On the sixth and final day, the paper described an even finer race of man-bats living near the temple, peacefully eating fruit. | Page 6; man-bats in an orchard. |
| 2.17 | And then the series ended, in the most convenient way possible. | Hold on the telescope. |
| 2.18 | The great lens had been left facing the Sun, it said. It focused the sunlight, and set the observatory on fire. | The sun's ray burns through; a flame; smoke drifts across the telescope. |
| 2.19 | No more observations. No way to check. | The smoke clears and the telescope is gone. |

### Chapter 3: EVERYONE BELIEVED IT
| ID | Line | Visual |
|---|---|---|
| 3.1 | New York went wild. | Street crowds, newsboys swarmed. |
| 3.2 | Crowds gathered outside The Sun's office for the latest edition. Other newspapers reprinted the story, and some praised it as a triumph of science. | The Sun's office front, then rival papers printing "MOON" headlines. |
| 3.3 | The Sun claimed it now sold more copies than any newspaper in the world. | Circulation chart; Tag "THE SUN CLAIMED". |
| 3.4 | It printed the series as a pamphlet, which sold in the tens of thousands. Prints of the man-bats went on sale. | Pamphlet stack; a print shop window with man-bat lithographs. |
| 3.5 | Why did so many people believe it? Partly because it sounded like real science. It was full of measurements, technical details and real scientists' names. | Page detail: dense columns, numbers highlighted. |
| 3.6 | And partly because some respected writers of the time really did believe other worlds might be inhabited. One popular author had even estimated how many people might live on the Moon. | A book "CELESTIAL SCENERY" (period-style) with a big number. |
| 3.7 | The story goes that two professors from Yale came to New York to see the original Scottish journal, and were sent from office to office until they gave up. | Two professors bounced between doors; Tag "THE STORY GOES". |
| 3.8 | Not everyone was fooled. Rival editors smelled a rat, especially one newspaper that had just been started that year: the New York Herald. | Herald masthead; its editor scowling at The Sun. |

### Chapter 4: THE MAN BEHIND IT
| ID | Line | Visual |
|---|---|---|
| 4.1 | The man who wrote it was a reporter at The Sun named Richard Adams Locke. | Locke at his desk, quill, by lamplight. |
| 4.2 | Locke was a well-educated Englishman, and he knew enough real astronomy to make it all sound convincing. | Locke with star charts and books. |
| 4.3 | Within a few weeks, the truth got out. The story goes that Locke admitted it over drinks to a reporter from a rival paper, who printed the confession. | A tavern table; the rival reporter's notebook; "HOAX!" headline. |
| 4.4 | And The Sun? It never really apologised. It suggested the story might be a hoax, and said it had given readers some harmless fun. | The Sun page, a small item; the readers shrug and laugh. |
| 4.5 | Readers didn't seem to mind much. The Sun kept most of its new readers, and became one of the biggest newspapers in America. | Circulation line steady, then up. |
| 4.6 | One person who did mind was a young writer named Edgar Allan Poe. | Poe at his desk, glowering. |
| 4.7 | A few weeks earlier, Poe had published his own story about a trip to the Moon. He believed Locke had stolen his idea, and he never finished the sequel. | Poe's magazine story, a balloon to the Moon; crumpled pages. |
| 4.8 | Nine years later, Poe got his own hoax printed in the very same newspaper: a fake story about a balloon crossing the Atlantic in three days. | The Sun page "THE ATLANTIC CROSSED IN THREE DAYS!"; a balloon. Tag "1844". |
| 4.9 | And Herschel himself? When the news reached him in South Africa, he's said to have found it funny, at first. | Herschel reading the pamphlet at the Cape, smiling. |
| 4.10 | Later, he got rather tired of people asking him about the man-bats. | Letters pile up on his desk; he sighs. |
| 4.11 | The Great Moon Hoax was one of the first big media hoaxes. A story that spread faster than anyone could check it, because it was exciting, and because it sounded official. | The masthead with the presses spinning; the paper multiplies across the frame. |
| 4.12 | Nearly two hundred years later, that part hasn't changed at all. | Final: the Moon rises over the city rooftops, quiet, no creatures. Camera rises. |
| E | (end card, no VO) | `LongformEndCard`. |

Chapter cards (no VO, as in LF01, ChapterCard number/word/title):
- "CHAPTER ONE · THE PENNY PAPER"
- "CHAPTER TWO · SIX ARTICLES"
- "CHAPTER THREE · EVERYONE BELIEVED IT"
- "CHAPTER FOUR · THE MAN BEHIND IT"

---

### Task 1: Fact check and final script

**Files:** Create `episodes/lf02-moon-hoax/FACTS.md`, `episodes/lf02-moon-hoax/SCRIPT.md`.

- [ ] For every claim above, find ≥ 2 independent sources (e.g. Museum of Hoaxes, Smithsonian, Library of Congress, Britannica, Matthew Goodman *The Sun and the Moon* (2008), the original articles' text). The claims are:
  - the six-cent vs one-cent prices; Day and the 1833 founding; newsboys
  - Herschel at the Cape from 1834
  - the run dates Aug 25–31 and six installments
  - the Edinburgh Journal of Science having ceased publication; Dr Andrew Grant
  - the lens size and weight; the 18-inch resolving claim
  - each day's creatures and their order
  - Vespertilio-homo, the 4 ft height and copper hair
  - the temple description; the fire ending
  - crowds and reprints; the "world's largest circulation" claim; pamphlet sales
  - Thomas Dick's population estimate (the "popular author" in 3.6; name him only if verified)
  - the Yale professors; the Herald's role
  - Locke's identity, background and confession route
  - The Sun's response and non-retraction
  - Poe's Hans Pfaall timing and the abandoned sequel; the 1844 Balloon Hoax being in The Sun
  - Herschel's reaction
- [ ] Write `FACTS.md`: a table of claim → verdict (OK / HEDGE / WRONG) → sources → suggested wording.
- [ ] Write `SCRIPT.md`: the script tables with only the WRONG or needs-hedge lines changed. List each change at the top with its reason. Keep the line IDs, and use letter suffixes (e.g. 2.9a) for any line added.
- [ ] Estimate the narration length (words ÷ 2.6 words/s at speed 1.05, plus gaps). If it's under 7:30, propose up to 8 fact-checked extension lines from the sources, with suffix IDs, in `extension-lines.md`. Don't put them into SCRIPT.md; the controller decides.
- [ ] Report the changes and the estimate.

### Task 2: Narration, SFX, music bed and timeline (after the Task 1 ruling)

**Files:** `episodes/lf02-moon-hoax/{lines.json, scripts/gen_audio.py, scripts/build_timeline.py, scripts/test_build_timeline.py, timeline.json, music.json, alignment/*.json, audio-report.md}`. Outputs go to `public/lf02/vo/<ID>.wav`, `public/lf02/sfx/*.wav` and `public/lf02/music/*.mp3`.

- [ ] Copy LF01's three scripts and change the paths and prefixes to lf02. The `test_build_timeline.py` tests must pass unchanged, apart from the IDs and the LF02 chapter list. Run it and see 17/17 pass.
- [ ] Add a RED test, `test_vo_loudness_target`: every generated VO wav, when measured with ffmpeg `ebur128`, has integrated loudness within −16 ± 1 LUFS. Then make `gen_audio.py` loudnorm each VO clip to −16 LUFS (single pass, TP −1.5) after generation. This is the LF01 fix: the raw mix was −22 LUFS.
- [ ] Generate the VO idempotently with alignment saved to `alignment/<ID>.json`. Use the George settings, and spell out numbers in the TTS text.
- [ ] Timeline: base gap 0.5 s, chapter cards 120 f, title 150 f, end 180 f. Extra gaps: C.4 0.6, C.6 0.4, 1.9 0.6, 2.10 0.5, 2.17 0.4, 2.19 0.6, 4.12 1.0. The output keeps the LF01 `timeline.json` schema exactly (`{id, kind, chapter, startFrame, durationFrames, audio, voStartFrame, voDurationSec, sfx[], caption, label}`).
- [ ] SFX: reuse the `public/lf01/sfx` and `public/ep0*/sfx` files that fit (stamp, whoosh, crowd, press, page turn, quill). Generate only what's missing: newsboy shouts (wordless crowd/street), a telescope crank, a fire whoosh, waves, a night ambience and a tavern murmur.
- [ ] Music via ElevenLabs:
  - (a) a wry 1830s parlour/chamber bed, about 2–3 min and loopable
  - (b) a "wonder" bed for the Moon reveals in Ch 2 (music box / celesta feel)
  - (c) a short sting
  
  Record the files in `music.json`. Ducked levels are decided in Task 4, not here.
- [ ] Report the total duration (target 7:30–9:30), the per-clip loudness range and any lines regenerated.

### Task 3: Figures and props + cast sheets (parallel with Task 2)

**Files:** `src/longform/figures/{MoonHoaxPeople.tsx, MoonCreatures.tsx, MoonPlaces.tsx, NewsProps.tsx, NYC1835.tsx}` and `src/longform/figures/CastSheetLF02.tsx` (sheets a–c). Register the sheets in LongformRoot.

**Interfaces produced.** These follow LF01 figure conventions: `x y scale facing` plus pose props, with outlines via `strokeFor/useScreenScale` from `src/kit/figures/shared`. Reuse `regencyRig`/`lfShared` from `src/longform/figures/` by import.
- `<Locke x y scale facing pose("write"|"stand"|"drink"|"gesture") />`, `<Herschel x y scale facing pose("observe"|"read"|"smile"|"sigh") />`, `<BenDay x y scale pose("press"|"stand") />`, `<Poe x y scale pose("write"|"glower") />`, `<Newsboy x y scale pose("shout"|"run") phase />`, `<Reader1835 variant("man"|"woman"|"gent") pose("read"|"point"|"gasp") />`, `<Professor x y scale />`. The clothing is 1830s: tailcoats, top hats, bonnets. No bowlers, which are 1850s+ (an LF01 lesson).
- `<ManBat x y scale facing pose("stand"|"wings"|"talk"|"eat") wing={0..1} phase />`: copper-haired and dignified, not scary. `<MoonBison />`, `<MoonUnicorn />` (navy2 goat, single horn), `<BipedBeaver pose("walk"|"carry") />`.
- `<MoonLandscape width height layers />` (forest, lake with `waveT`, red flowers, cliffs; parallax), `<SapphireTemple x y scale glow />`, `<BeaverVillage chimneys smokeT />`, `<Moon x y r craters />`.
- `<SunPage x y scale date headline day={1..6|0} />`: a legible masthead "THE SUN", date line, Anton headline, greeked columns. Day 0 is the cold-open front page. `<Pamphlet />`, `<HeraldMasthead />`, `<CirculationChart value={0..1} />`, `<HandPress x y scale pullT />`, `<SpecimenLabel text />`.
- `<Telescope1835 x y scale lensDiameter burning={0..1} />` (the invented giant one), `<HerschelTelescope />` (the real Cape instrument, modest), `<NYStreet1835 width height />` (brick row houses, gas-lamp-free — whale-oil lamps, horse carts), `<SunOffice />`, `<Tavern />`, `<CapeObservatory />` (Table Mountain silhouette).
- [ ] Build the sheets and render them to `docs/screenshots/lf02-cast-*.png`. View and iterate until all of these hold:
  - The man-bats read clearly at 25% size.
  - The New York of 1835 reads as pre-Civil-War, not Victorian London.
  - The newspaper headlines are legible at 1080p.
- [ ] Verify: tsc and both md5 checks.

### Task 4: Composition + cold open, title, Chapter 1

**Files:** `src/longform/lf02/{LF02.tsx, timeline.ts, words.json, Placeholder.tsx, beats.ts, chapters/{cold,ch1,ch2,ch3,ch4}.ts, scenes/Cold*.tsx, scenes/Ch1*.tsx, scenes/parts/*}`, `scripts/render_lf02_stills.mjs`. Register `LF02` in LongformRoot, with its duration taken from the timeline.

- [ ] Mirror the LF01 structure. `wordAt`/`voAt` helpers read `alignment` → `words.json`. Each beat's mid-frame is placeholder-safe.
- [ ] `render_lf02_stills.mjs` renders the **15%, 50% and 85%** frames of each beat to `docs/screenshots/lf02-beats/<ID>-{a,b,c}.png`, and accepts a chapter filter. The 15% and 85% frames catch typing-on and pan clipping.
- [ ] **Audio level check (do this now, not at the end):** render the audio only, `npx remotion render src/longform/index.ts LF02 out/lf02-audio-check.wav --codec=wav`, and measure it with ebur128. Set the music bed ducking so that VO-to-music sounds like LF01, and the full raw mix lands between −18 and −16 LUFS. Record the values in the report.
- [ ] Build C.1–C.6, the title, the Ch 1 card and 1.1–1.9. Every beat uses `Camera` or layered motion. Keep scene files to about 350 lines or fewer, and no scene imports another scene.
- [ ] Verify: tsc; stills for C and 1, viewed; both md5 checks.

### Task 5: Chapter 2 scenes (2.1–2.19 + card)
- [ ] Build `Ch2*.tsx`. Each day opens on `<SunPage day={n}>` with a camera push into the vision. Time 2.3's "did not exist" silhouette, 2.10's chimney and 2.19's "No way to check" to the word alignment. Use the music "wonder" bed here. Verify as in Task 4.

### Task 6: Chapter 3 scenes (3.1–3.8 + card)
- [ ] Build `Ch3*.tsx`. Pin the "THE SUN CLAIMED" / "THE STORY GOES" tags on screen for the whole of their line. Verify as in Task 4.

### Task 7: Chapter 4 scenes + end card (4.1–4.12, E) + thumbnail
- [ ] Build `Ch4*.tsx` and the end card. The final beat 4.12 is a quiet Moon over rooftops, with no creatures. Verify as in Task 4.
- [ ] `LF02Thumb` Still 1280×720: a man-bat with its wings spread beside a `SunPage` headline, with big Anton text "NEW YORK BELIEVED THIS". Use no more than 4 words per line, and it must be readable at 320 px wide. Register it and render to `docs/screenshots/lf02-thumb.png`.

### Task 8: Render, check, deliver
- [ ] Preflight:
  - `node -v` ≥ 22
  - `df -h ~` ≥ 25 GB free (if not, report it; don't delete anything outside `out/lf02*` and this session's scratchpad)
  - no other remotion render running
- [ ] Render the audio-only WAV and the muted h264 separately (`--muted`, `--timeout=120000`, `--concurrency=4`), each in the background, then mux them into `out/lf02-moon-hoax.mp4`.
- [ ] Two-pass loudnorm to −14 LUFS with TP ≤ −1.0 dBTP, and verify the final file with ebur128.
- [ ] Run blackdetect, freezedetect (> 4 s) and silencedetect (> 3 s). Explain every hit against the timeline, or fix and re-render the affected range.
- [ ] Grab 15 frames: the mid-point of every chapter and title, 8 spread points and the end card. Save them as `docs/screenshots/lf02-final-*.png` and view them.
- [ ] Write `YouTube copy.txt`. Main title: "New York Believed There Were Bat-People on the Moon (The Great Moon Hoax)", plus 2 alternates. Include:
  - a description: 3 short true paragraphs and a sources line
  - chapter timestamps from the timeline, starting at 0:00
  - tags
  - a Facebook caption
- [ ] Copy `The Newspaper That Found Life on the Moon.mp4`, `Thumbnail.png`, `Script.md` and `YouTube copy.txt` to the deliverables dir. Make `out/lf02-preview-phone.mp4` at 480p and **under 28 MB**, for phone preview.
