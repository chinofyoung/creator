### Task 4: Scenes 7–11

Create `Beat07Codebreakers.tsx`, `Beat08Patterns.tsx`, `Beat09Theories.tsx`, `Beat10Claims.tsx` and `Beat11Yale.tsx`, then swap them in. Build them and verify them.



## Global constraints

- **No git:** this is not a git repo, so run no git commands and create no worktrees. Never run npm install; `node_modules` is a symlink.
- **Length:** 1080x1920 at 30 fps. Target 55–62 s; up to 66 s is accepted. Don't cut lines.
- **Palette:** the noir inks only: INK `#121417`, SLATE `#1c2530`, SLATE_MID `#3d4b5a`, FOG `#8e9ba6`, MANILA `#e6d8b8`, MANILA_SHADE `#c8b48a`, PHOTO `#efe9dc`, RED `#b0261c`.
  - RED is the only accent, used only for string, pins, stamps, marker notes and the caption keyword.
  - The manuscript pages may use MANILA/PHOTO vellum tones with SLATE ink. Its famous green and blue pigments are NOT reproduced; stay in the noir inks.
- **Type:**
  - Big Shoulders Stencil 800 for titles and stamps.
  - Special Elite for typewriter labels.
  - Oswald 700 for caption pills, with one red keyword.
  - Permanent Marker for handwritten notes.
  - Exhibit labels are at least 32 px.
- **Safe area:** no type at top y<154, bottom y>1498 or right x>950. The caption pill must end at x≤950.
- **Evidence prints:** duotone slate halftone illustrations. The manuscript pages are drawn as our own stylised pastiche, not traced from real folios:
  - Looping invented glyphs ("Voynichese-like" squiggles of our own design).
  - Fanciful plants with odd roots.
  - Circular star charts.
  - Pipes and pools.
  - The famous bathing-figure pages are suggested only by pools and pipes with tiny, abstract, non-nude blob figures, or omitted.
- **Voice:** Brian (`nPczCjzI2devNBz1zQrb`), eleven_v4, stability 0.45, similarity 0.75, style 0.35, speaker boost on, speed 1.0.
- **API key:** read it from `ELEVENLABS_API_KEY` only and never print it. Turn the sandbox off for network calls and renders.
- **Never include:** "Unsolved Mysteries" as a title, GoAbroad references, "Why Does That Happen?", Weird History branding, a host, horror or sensationalism.
- **Accuracy:** stick to the record. Hedge the emperor story ("it's said"), and don't endorse any claimed decipherment.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Still Unsolved/Season 1/Ep03 - The Voynich Manuscript/` containing `Ep03 - The Voynich Manuscript.mp4`, `Script.md` and `Post copy.txt`. Also `out/ep03-preview-small.mp4`.
- **Screenshots:** PNGs go only in `docs/screenshots/`.
- **Facts:**
  - The book is a hand-written codex of about 240 vellum pages.
  - The vellum was radiocarbon-dated (University of Arizona, 2009) to 1404–1438, the early 1400s.
  - It is written in an unknown script that has never been deciphered.
  - Its illustrations show unidentified plants, astronomical and zodiac diagrams, and "balneological" pages of pools and tubes.
  - It is named after Wilfrid Voynich, the book dealer who acquired it in 1912.
  - It is held at Yale's Beinecke Rare Book & Manuscript Library (MS 408).
  - A 1665/66 letter says Emperor Rudolf II bought it for 600 ducats. That is a claim, so say "it's said".
  - Leading codebreakers tried and failed, including William Friedman, who led the team that broke Japan's PURPLE cipher before WWII.
  - The text shows statistical patterns similar to natural language.
  - Theories: a cipher, an unknown or constructed language in an invented script, or an elaborate hoax.
  - Claimed solutions appear regularly, and none has been accepted by experts.

## Review focus

1. **The invented manuscript pages look convincing** and are our own design. Nothing is nude or crude.
2. **Accuracy:** hedges in place, and no decipherment endorsed.
3. **The look and motion match Ep 1–2** and reuse the kit.
4. **Caption sync** and the safe area.
5. **The final line lands:** "no one can read a single word."

---

## Episode script (exact copy)

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | There's a 600-year-old book that nobody on Earth can read. | There's a six-hundred-year-old book that nobody on Earth can read. | Hook. A typed line "STILL UNSOLVED · CASE 03". The stencil title "THE BOOK NO ONE CAN READ" thuds in. A print of an open manuscript spread slides in, and the UNSOLVED stamp lands. |
| 2 | It's called the Voynich Manuscript, after the book dealer who bought it in 1912. | It's called the Voynich Manuscript, after the book dealer who bought it in nineteen twelve. | The tab types "CASE NO. MS 408 · VOYNICH". An index card "ACQUIRED 1912 · W. VOYNICH, BOOK DEALER". A print of a closed, worn vellum book. |
| 3 | Its pages were made in the early 1400s. | Its pages were made in the early fourteen-hundreds. | A lab-report card typed "RADIOCARBON · VELLUM · 1404–1438", stamped "DATED". |
| 4 | It's full of writing in an alphabet no one recognizes. | (same) | A close-up print of looping invented glyphs. Red marker circles one word with "?". Caption keyword "ALPHABET". |
| 5 | And drawings of plants that don't seem to exist. Star charts. Strange tubes and pools. | (same) | Three prints pinned one by one: an odd plant with tangled roots, a circular star chart, pipes and pools. |
| 6 | It's said an emperor once paid a fortune for it. | (same) | An old letter card in faded type "…600 DUCATS…" with a small crown seal. A marker note "LEGEND?". |
| 7 | Top codebreakers, including those who cracked secret codes in World War Two, tried to read it. They failed. | (same) | A print of a 1940s codebreaker's desk with a lamp and stacked papers (no person). Index card "W. FRIEDMAN · CODEBREAKER", then a "FAILED" stamp. |
| 8 | The writing follows patterns, like a real language. | (same) | A chart card with a simple hand-drawn bar chart of glyph frequencies, red string from the bars to the glyph print. |
| 9 | So is it a secret code? A lost language? Or a brilliant hoax? | (same) | Three theory cards slide in: "THEORY 1 · CIPHER", "THEORY 2 · LOST LANGUAGE", "THEORY 3 · HOAX". Each is stamped "UNPROVEN". |
| 10 | Every few years someone claims they've cracked it. None has convinced the experts. | (same) | Several clipped "SOLVED!" news slips pile up and get stamped "REJECTED" one after another. |
| 11 | It sits in a library at Yale today. And still, no one can read a single word. | (same) | A print of a library vault shelf with one box labelled "MS 408". Pull back to the folder, strung together. The folder closes and CASE OPEN lands on the last word. |
| — | (end card) | — | The kit `EndCard`, unchanged. |

**SFX:**

| Name | Source or prompt | Where |
|---|---|---|
| shared foley | Reuse `public/shared/sfx/` | Throughout |
| `ep03/pages` | "old vellum book pages turning slowly" (2.0 s) | Beats 1, 2, 5 |
| `ep03/scratch` | "quill pen scratching on parchment" (1.5 s) | Beat 4 |
| `ep03/library` | "quiet old library ambience, clock ticking softly" (5.0 s, loopable) | Beats 2, 11 (low, about 0.2) |

---

## Controller notes from Task 3
- Run `export PATH=~/.nvm/versions/node/v22.22.0/bin:$PATH` before any node, tsc or remotion command.
- Read docs/superpowers/sdd-ep03/task-3-report.md first, including the fix round. It covers the SCENES map, placeholders, caption chunks and the beat-local cue tables for beats 7–11.
- Use src/episodes/ep01 and ep02 Beat09–Beat11 as references for theory cards, the folder close and the pull-back. Copy their patterns; do not import them.
- Beat 9: three theory cards, each stamped UNPROVEN. Keep stamps ≥20 px clear of x 950.
- Beat 10: the "SOLVED!" slips get stamped REJECTED one after another, each on its stamp cue. Endorse no specific decipherment, and name no claimant.
- Beat 11: use SLOW_CAMERA for beats 10 and 11. The folder close in beat 11: the cover swing overdraws to the left when open is between 0.5 and 1, and it is edge-on at 0.5, so leave room, never hold near 0.5, and render 3–4 stills across the swing. CASE OPEN uses Stamp dropScale at about 1.3 and lands just after the last word ("word") ends. Measure the VO, and if the cue lands mid-word, move it in episodes/ep03-voynich/timeline.json, the way Ep01 and Ep02 did. The stamp SFX must end before the end card.
- Delete scenes/parts/Placeholder.tsx once it is unused.
- Boundaries: edit only src/episodes/ep03/ and episodes/ep03-voynich/timeline.json, and only the CASE OPEN cue there. Another agent may be rendering Ep02, so don't touch src/episodes/ep02, Root or package.json.
