### Task 2: Ep 5 voice, sound effects and timeline (runs in parallel)

In `episodes/ep05-db-cooper/`, create `SCRIPT.md`, `lines.json`, `scripts/` (copied from Ep 3), `timeline.json`, `audio-report.md` and `ep05-narration-preview.mp3`. Output goes to `public/ep05/`.

- Copy the tests and run them RED, then GREEN.
- Generate the audio idempotently, with the sandbox off.
- Loop beds: apply static gain to about −20 LUFS before the crossfaded loop.
- One-shots: trim leading silence to ≤50 ms and use `gain_db` to land at roughly −24 to −28 LUFS. Record `lead` and `gain_db`.
- Build the timeline at gap 0.25 with extra_gaps `{6: 0.6, 11: 0.8}`. Stay at or under 1980 frames.
- Place SFX at absolute frames. Add the top-level `ambient` array: roomtone at 0.18 throughout, plus the beds.
- Report the LUFS of each new SFX and the total.


## Global constraints

- **No git:** this is not a git repo, so run no git commands and create no worktrees. Never run npm install.
- **Node:** run `export PATH=~/.nvm/versions/node/v22.22.0/bin:$PATH` before any node, tsc or remotion command.
- **Length:** 1080x1920 at 30 fps. Target 55–62 s; up to 66 s is accepted. Don't cut lines.
- **Palette:** the noir inks only:
  - INK `#121417`
  - SLATE `#1c2530`
  - SLATE_MID `#3d4b5a`
  - FOG `#8e9ba6`
  - MANILA `#e6d8b8`
  - MANILA_SHADE `#c8b48a`
  - PHOTO `#efe9dc`
  - RED `#b0261c` is the only accent, used only for string, pins, stamps, marker notes and the caption keyword.
- **Type:**
  - Big Shoulders Stencil 800 for titles and stamps.
  - Special Elite for typewriter labels.
  - Oswald 700 for caption pills, with one red keyword.
  - Permanent Marker for notes.
  - Exhibit labels are at least 32 px.
- **Safe area:** no type at y<154, y>1498 or x>950. The caption pill must end at x≤950. Stamps stay at least 20 px clear of x 950.
- **Evidence prints:** duotone slate halftone illustrations, each with one clear silhouette.
  - Never photoreal, never real photos, never portraits.
  - Never recreate the FBI composite sketch.
  - The hijacker appears at most as a distant, faceless silhouette, for example a figure on the airstair in the dark.
- **Tone:**
  - Don't glamorize the crime or treat him as a folk hero.
  - Nobody was hurt; say nothing that suggests otherwise.
  - Name no suspects.
- **Voice:** Brian (`nPczCjzI2devNBz1zQrb`), eleven_v4, stability 0.45, similarity 0.75, style 0.35, speaker boost on, speed 1.0.
- **API key:** read it from `ELEVENLABS_API_KEY` only and never print it. Turn the sandbox off for network calls and renders.
- **Never include:** "Unsolved Mysteries" as a title, GoAbroad references, "Why Does That Happen?", Weird History branding, or a host.
- **Accuracy:** stick to the record.
- **Facts:**
  - On 24 November 1971 (Thanksgiving eve), a man who bought a ticket as "Dan Cooper" boarded Northwest Orient Flight 305, Portland to Seattle, a Boeing 727. "D.B." was a press mix-up.
  - He handed a flight attendant a note saying he had a bomb in his briefcase.
  - He demanded $200,000 and four parachutes.
  - At Seattle–Tacoma the 36 passengers were released in exchange for the money and parachutes.
  - The plane took off again, heading for Mexico City via Reno, with a small crew.
  - At night and in the rain over southwest Washington, he lowered the 727's rear airstair and jumped.
  - A large search found no trace.
  - In February 1980, 8-year-old Brian Ingram found $5,800 in decaying ransom bills on the Columbia River shore (Tena Bar) near Vancouver, Washington. The serial numbers matched.
  - The FBI case name was NORJAK. In July 2016 the FBI said it was no longer actively investigating.
  - It is widely described as the only unsolved hijacking in U.S. commercial aviation history.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Still Unsolved/Season 1/Ep05 - D.B. Cooper/` containing `Ep05 - D.B. Cooper.mp4`, `Script.md` and `Post copy.txt`. Also `out/ep05-preview-small.mp4`.
- **Screenshots:** PNGs go only in `docs/screenshots/`.


## Review focus

1. **No glamorizing,** no suspects named, and no faces.
2. **Accuracy:** figures ($200,000, $5,800, 1971, 1980, 2016) and the "Dan Cooper" ticket name.
3. **The airstair jump beat lands** as the reveal.
4. **The look and motion match Ep 1–4,** and the kit is reused.
5. **Caption sync,** the safe area, and CASE OPEN landing just after the last word.


## Episode script (exact copy)

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1971, a man hijacked a plane, collected a fortune, and jumped into the night. | In nineteen seventy-one, a man hijacked a plane, collected a fortune, and jumped into the night. | Hook: typed "STILL UNSOLVED · CASE 05". The stencil title "THE MAN WHO JUMPED" thuds in. A print of a 727 silhouette in the night rain with its rear stairs lowered slides in, and the UNSOLVED stamp lands. |
| 2 | He bought his ticket under the name Dan Cooper, for a short flight from Portland to Seattle. | (same) | The tab types "CASE NO. 1971-11 · NORJAK". A ticket card is typed "PASSENGER: DAN COOPER · PORTLAND → SEATTLE". |
| 3 | Mid-flight, he handed a flight attendant a note. It said he had a bomb. | (same) | A print of a closed briefcase on an airline seat. A folded note slip typed "…BOMB IN MY BRIEFCASE…". Keyword "BOMB". |
| 4 | He demanded $200,000 and four parachutes. | He demanded two hundred thousand dollars and four parachutes. | A print of a money bag and four parachute packs. A typed tag "$200,000 · 4 PARACHUTES". |
| 5 | In Seattle, he let the passengers go, took the money, and ordered the plane back into the sky. | (same) | A print of the 727 on a night tarmac with a fuel truck. A typed tag "SEATTLE · 36 PASSENGERS RELEASED". |
| 6 | Somewhere over the forests of Washington, he lowered the rear stairs and jumped. | (same) | A print of the open rear airstair above a dark forest in the rain, with a tiny faceless silhouette or none. Keyword "JUMPED". |
| 7 | Despite a huge search, no trace of him was found. | (same) | A map print of southwest Washington with a red-marked search area. A typed "SEARCH AREA" label, then a "NO TRACE" stamp. |
| 8 | Then, in 1980, a boy found $5,800 of the ransom money by the Columbia River. | Then, in nineteen eighty, a boy found fifty-eight hundred dollars of the ransom money by the Columbia River. | A print of a riverbank with decaying bills in the sand. A typed tag "1980 · $5,800 · SERIAL NUMBERS MATCH". Keyword "RANSOM". |
| 9 | But how did it get there? And where was the rest? | (same) | Red string runs from the cash print to the search-area map. A marker "?" sits between them. |
| 10 | Some think he died in the jump. Others think he survived and simply disappeared. | (same) | Two theory cards: "THEORY 1 · DIED IN THE JUMP" and "THEORY 2 · SURVIVED AND VANISHED". Each is stamped "UNPROVEN". |
| 11 | The FBI stopped actively investigating in 2016. To this day, no one knows who D.B. Cooper really was. | The F.B.I. stopped actively investigating in twenty sixteen. To this day, no one knows who D.B. Cooper really was. | A typed memo slip "FBI · NORJAK · 2016". Pull back to the folder with all exhibits strung together. The folder closes, and CASE OPEN lands just after the last word. |
| — | (end card) | — | The kit `EndCard`, unchanged. |

**SFX:**

| Name | Source or prompt | Where |
|---|---|---|
| shared foley | Reuse `public/shared/sfx/` | Throughout |
| `ep05/cabin` | "1970s jet airliner cabin hum, steady, continuous, loopable" (5.0 s) | Bed on beats 1–4 and 6 (about 0.22) |
| `ep05/windrush` | "rush of wind and engine roar as an aircraft door opens in flight" (2.0 s) | Beat 6, on "lowered the rear stairs" (about 0.5) |
| `ep05/rain` | "steady night rain on a forest, loopable" (5.0 s) | Bed on beats 6–7 (about 0.2) |

---

