### Task 2: Ep 9 voice, sound effects and timeline (runs in parallel)

In `episodes/ep09-kryptos/`, create `SCRIPT.md` (verbatim), `lines.json`, `scripts/` (copied from Ep 6), `timeline.json`, `audio-report.md` and `ep09-narration-preview.mp3`. Output goes to `public/ep09/vo/` and `public/ep09/sfx/`.

- Copy the tests and run them RED, then GREEN. Load the API key with the Global command; never echo it.
- Generate the audio idempotently, with the sandbox off. Check "Kryptos" is said "KRIP-tose" and "C.I.A." as letters.
- Loop beds: `loopable()` to about −20 LUFS with the gain clamp. One-shots: trim leading silence to ≤50 ms and use `gain_db` to land at −24 to −29 LUFS; record `lead` and `gain_db` in lines.json.
- Build the timeline at gap 0.25 with extra_gaps `{5: 0.5, 9: 0.4, 11: 0.8}`. Stay at or under 1980 frames; if over, shrink extra_gaps first.
- Measure VO phrase ends and cue the SOLVED triple (5), both UNPROVEN (9), NOT PUBLIC (10) and CASE OPEN (11) at phrase end + 1–3 frames, adding a hold where a stamp SFX would overrun.
- Place SFX at absolute frames, and put the top-level `ambient` array in the timeline (roomtone 0.18 throughout, plus the courtyard bed).
- `audio-report.md`: measured LUFS of every new SFX at its played gain, each stamp cue with its phrase-end frame, and the total.


## Global constraints

- **No git:** this is not a git repo, so run no git commands and create no worktrees. Never run npm install.
- **Node:** run `export PATH=~/.nvm/versions/node/v22.22.0/bin:$PATH` before any node, tsc or remotion command.
- **Length:** 1080x1920 at 30 fps. Target 55–62 s; up to 66 s is accepted (≤1980 frames). Don't cut lines.
- **Palette:** the noir inks only: INK `#121417`, SLATE `#1c2530`, SLATE_MID `#3d4b5a`, FOG `#8e9ba6`, MANILA `#e6d8b8`, MANILA_SHADE `#c8b48a`, PHOTO `#efe9dc`, RED `#b0261c`. RED is the only accent: string, pins, stamps, marker notes and the caption keyword. The copper screen is drawn in the duotone slate inks, not in copper colour.
- **Type:** Big Shoulders Stencil 800 for titles and stamps; Special Elite for typewriter labels; Oswald 700 for caption pills, with one red keyword per chunk; Permanent Marker for notes. Exhibit labels are at least 32 px.
- **Safe area:** no type at y<154, y>1498 or x>950. The caption pill must end at x≤950.
- **Stamps and folder:** stamps use `dropScale` ≈1.3 and stay ≥20 px clear of x 950 throughout the drop. The folder close never holds near open 0.5.
- **Stamp cues:** CASE OPEN and every verdict stamp (SOLVED, UNPROVEN, NOT PUBLIC) land just after the phrase they punctuate ends, never mid-phrase. Task 2 measures VO phrase ends (per-frame loudness or silencedetect) and cues each stamp at phrase end + 1–3 frames. If a stamp's SFX would overrun its beat, add an extra_gaps hold to that beat (shrink other holds first to stay ≤1980 frames). Reviewers rejected Ep04 and Ep05 for this.
- **Audio levels:** loop beds land at about −20 LUFS via `loopable()` with gain clamped `max(-30.0, min(60.0, ...))`. One-shot SFX land at −24 to −29 LUFS using `gain_db` in lines.json (Ep06's printer shipped at −11.9 LUFS and had to be redone). Leading silence ≤50 ms. `audio-report.md` is a required deliverable.
- **Evidence prints:** duotone slate halftone illustrations, each with one clear silhouette. Never photoreal, never real photos, never portraits; Sanborn appears only as a typed name.
- **Ciphertext:** the sculpture's letters appear only as abstract letter texture: randomized letters, never the real ciphertext, its line layout or the Vigenère tableau. Never reproduce the artwork. The four clue words (BERLIN, CLOCK, NORTHEAST, EAST) may appear as typed words on slips, not placed in the ciphertext.
- **Built-in rings and tags:** never stack a red MarkerCircle on a piece's built-in dashed ring. Any built-in tag must pass the safe area and ≥32 px effective size at its placement, and the piece needs a `labels` prop to turn tags off.
- **Kit files:** art goes in `src/kit/scenes/kryptos-*.tsx`, each under about 240 lines, appended to `src/kit/scenes/index.ts`, with a kit sheet `still:kit09`.
- **Root and package.json:** only one agent edits `src/Root.tsx` and `package.json` at a time; the controller serializes this across episodes. Task 1 registers the kit sheet, Task 3 the composition, Task 5 adds `render:ep09`. Task 2 and Task 4 never touch them.
- **Tone:** puzzle-box curiosity. No spy-thriller menace, no claims about what the CIA is hiding.
- **Voice:** Brian (`nPczCjzI2devNBz1zQrb`), eleven_v4, stability 0.45, similarity 0.75, style 0.35, speaker boost on, speed 1.0.
- **API key:** load it with `export ELEVENLABS_API_KEY="$(zsh -ic 'printf %s "$ELEVENLABS_API_KEY"' 2>/dev/null)"`. Never echo it, never dump env. Turn the sandbox off for network calls and renders.
- **Never include:** "Unsolved Mysteries" as a title, GoAbroad references, "Why Does That Happen?", Weird History branding, a host, or horror.
- **Accuracy:** stick to the record. Never include:
  - the name of any solver or would-be solver (of K1–K3, of the 2025 archive find, or online claimants), or of the buyer; say "two writers" and "a private buyer";
  - any claim that K4 has been publicly solved or deciphered, or that its plaintext has been published; self-published 2026 "solutions" are unverified;
  - the K1–K3 plaintexts quoted, or the ciphertext reproduced;
  - the auction price in VO (it may go in the description: about $963,000).
- **Facts:**
  - Kryptos, by artist Jim Sanborn, was dedicated on 3 November 1990 in a courtyard at CIA headquarters in Langley, Virginia. Its main element is an S-shaped copper screen cut with letters, beside petrified wood, granite, quartz and a pool.
  - Sanborn designed the codes with help from a retiring CIA cryptographer (Ed Scheidt; do not name in VO).
  - The screen carries four encrypted passages, K1–K4, plus a tableau.
  - K1–K3 were publicly solved by 1999 (an NSA team had privately solved them by 1992–93). K2 hints at something buried nearby; K3 paraphrases Howard Carter's account of opening Tutankhamun's tomb.
  - K4 is 97 characters and has resisted public cryptanalysis for over 35 years.
  - Sanborn released plaintext clues: BERLIN (2010), CLOCK (2014), NORTHEAST (January 2020), EAST (August 2020).
  - In September 2025, two writers found scraps with the K4 plaintext among Sanborn's papers at the Smithsonian's Archives of American Art. They found it; they did not decipher it. Sanborn confirmed it. The files were sealed (reportedly until 2075), and the writers have not published it.
  - Sanborn's archive, including the K4 solution, sold at RR Auction on 20 November 2025 for about $963,000 to a buyer who kept the answer private (the buyer went public in June 2026 and still keeps it secret).
  - **Status:** someone holds the answer, but K4's plaintext is not public and no one has publicly cracked the cipher. "Publicly unsolved" is accurate as of December 2026.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Still Unsolved/Season 1/Ep09 - Kryptos/` containing `Ep09 - Kryptos.mp4`, `Script.md` and `Post copy.txt`. Also `out/ep09-preview-small.mp4`.
- **Screenshots:** PNGs go only in `docs/screenshots/`.


## Review focus

1. **Accurate status:** found in the archive, not cracked; not public; "publicly unsolved" said precisely.
2. **No solvers or buyer named,** and no reproduction of the ciphertext or artwork.
3. **The four clue words land** as the "doesn't add up" beat.
4. **Stamp cues:** the three SOLVED stamps, both UNPROVEN, NOT PUBLIC and CASE OPEN each land just after their phrase ends.
5. **Look, motion and levels match Ep 1–6,** the kit is reused, and the safe area holds.


## Episode script (exact copy)

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | At CIA headquarters stands a sculpture covered in code. One part has never been publicly cracked. | At C.I.A. headquarters stands a sculpture covered in code. One part has never been publicly cracked. | Hook. Typed "STILL UNSOLVED · CASE 09". Stencil title "THE CODE NO ONE HAS BROKEN" thuds in. A print of the S-curved screen in a courtyard slides in, and the UNSOLVED stamp lands. |
| 2 | It's called Kryptos. Artist Jim Sanborn unveiled it in 1990. | It's called Kryptos. Artist Jim Sanborn unveiled it in nineteen ninety. | The tab types "CASE NO. 1990-11 · KRYPTOS". Typed card "KRYPTOS · J. SANBORN · LANGLEY, VA". Keyword "KRYPTOS". |
| 3 | Its copper screen is cut with hundreds of letters, hiding four secret messages. | (same) | A close print of the screen as abstract letter texture, with four bands bracketed in red marker "K1 K2 K3 K4". Keyword "FOUR". |
| 4 | He built the codes with help from a veteran CIA code expert. | He built the codes with help from a veteran C.I.A. code expert. | A print of a desk with cipher wheels, pencils and graph paper under a lamp. Typed tag "CODES DESIGNED WITH CIA HELP". |
| 5 | By 1999, code breakers had cracked the first three. | By nineteen ninety-nine, code breakers had cracked the first three. | Three slips "K1", "K2", "K3" pinned in a row. Each gets a SOLVED stamp, a rapid triple just after "three". Keyword "CRACKED". |
| 6 | One hints at something buried nearby. Another retells the opening of King Tut's tomb. | (same) | Two small prints: a spade in a lawn, and a sealed tomb doorway lit by a candle. Typed tags "K2 · BURIED?" and "K3 · TUT'S TOMB". |
| 7 | But the fourth, just ninety-seven characters, refused to break. | (same) | The K4 band print, red marker circling it with "97". Keyword "FOURTH". |
| 8 | Over the years, Sanborn released clues: Berlin. Clock. Northeast. East. | (same) | Four typed slips pinned one by one: "BERLIN", "CLOCK", "NORTHEAST", "EAST", with a Berlin world-clock print. Red string joins them; marker "WHAT DO THEY MEAN?". Keyword "CLUES". |
| 9 | Some think K4 points to a final location. Others think it tells a story about Berlin. | (same) | Two theory cards: "THEORY 1 · A FINAL LOCATION" and "THEORY 2 · A BERLIN STORY". Each is stamped "UNPROVEN" just after its phrase. |
| 10 | In 2025, two writers found the answer in his archived papers, without cracking the code. The papers were sealed, and the answer was sold to a private buyer. | In twenty twenty-five, two writers found the answer in his archived papers, without cracking the code. The papers were sealed, and the answer was sold to a private buyer. | A print of archive shelves with one box tagged "SANBORN PAPERS". A typed slip "2025 · FOUND, NOT DECIPHERED". A NOT PUBLIC stamp lands just after "buyer". |
| 11 | Somebody knows what K4 says. But no one has ever publicly cracked it. | (same) | Pull back to the folder with all exhibits strung together. The folder closes, and CASE OPEN lands just after "cracked it". |
| — | (end card) | — | The kit `EndCard`, unchanged. |

**SFX:**

| Name | Source or prompt | Where |
|---|---|---|
| shared foley | Reuse `public/shared/sfx/` | Throughout |
| `ep09/courtyard` | "quiet outdoor courtyard ambience, soft breeze and gently trickling water, steady, continuous, loopable" (5.0 s) | Bed on beats 1–3, 7 and 9 (about 0.18) |
| `ep09/tumbler` | "soft mechanical clicks of a combination lock dial turning, short" (2.0 s) | Beat 7, under the K4 circle |
| `ep09/drawer` | "heavy metal archive drawer sliding shut with a muted clunk" (1.5 s) | Beat 10, on "sealed" |

---


## Controller ruling (from Ep06 review)
- Stamp SFX (shared stamp.wav) is inaudible after ~3 frames; SfxTrack caps/fades at beat end. Do NOT add holds so an 18-frame stamp clip fits — allow ~10–12 frames of visual dwell after the last stamp in a beat. Keep line gaps ≥0.25 s; never squeeze breaths to make stamps fit.

## Controller ruling: API key load (overrides Global constraint command)
Use exactly: export ELEVENLABS_API_KEY="$(zsh -ic 'printf "KEYMARK=%s\n" "$ELEVENLABS_API_KEY"' 2>/dev/null | sed -n 's/^KEYMARK=//p' | tail -n 1)"
Verify with [ ${#ELEVENLABS_API_KEY} -gt 20 ] && echo loaded. Never print the variable, env, or any captured shell output.
