### Task 2: Ep 3 script, voice, sound effects and timeline (parallel with Task 1)

**Files:**
- Create `episodes/ep03-dancing-plague/`, containing:
  - `SCRIPT.md` (the table above, verbatim)
  - `lines.json`
  - `scripts/` (copied from Ep 2 and parameterized, not rewritten; `plan_beats` and its tests unchanged in behavior)
  - `timeline.json` and `audio-report.md`
- Output: `public/ep03/vo/01–11.wav` and `public/ep03/sfx/*.wav`.

- [ ] **Step 1:** Copy the tests and run RED, then GREEN.
- [ ] **Step 2:** Generate the voice and SFX with the sandbox off, idempotently. Build the timeline at gap 0.2.
  - Expected `totalFrames` is 1650–1860.
  - If it's over, report back. Don't cut lines.
- [ ] **Step 3:** Write `audio-report.md`. Check that line 5's quoted words sound natural, and that line 7 ("It did not help.") lands as a deadpan beat.
- [ ] **Step 4:** Make `ep03-narration-preview.mp3`.


## Global constraints

- Not a git repo, so no git commands and no worktrees.
- 1080x1920 at 30 fps. Total 55–62 s. The script is written shorter than Ep 2, about 135 words against about 150.
- Use the `ink` palette and no other hues: paper `#f2e6c8`, brick `#b73a2b`, navy `#1d2c4d`, mustard `#e5a52e`, khaki `#9a8f56`, outline `#19151a`, skin `#efc59a`, navy2 `#2b4073`.
- Anton for titles. Oswald for captions and tags.
- Safe area: no type at top y<154, bottom y>1498 or right x>950.
- George voice: `JBFqnCBsd6RMkjVDRZzb`, eleven_v4, stability 0.4, similarity 0.75, style 0.5, speaker boost, speed 1.05.
- The API key comes from `ELEVENLABS_API_KEY` only and is never printed. The sandbox is off for network and renders.
- No "Why Does That Happen?" text, no GoAbroad references, no host.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Season 1/Ep03 - The Dancing Plague of 1518/`, containing `Ep03 - The Dancing Plague of 1518.mp4`, `Script.md` and `Post copy.txt`.
- **Content:**
  - The tone is wry and curious, slightly amazed it happened. These were real people who suffered, so the dancers look weary and dazed, never mocked. Jokes land on the authorities' "cure" and on the mystery.
  - Don't present unsettled details as fact. The number of dancers is uncertain ("some say hundreds"). Deaths are disputed by historians, so leave them out. The cause is unknown.
  - Period look: early-16th-century Alsace, with half-timbered houses and Strasbourg Cathedral's single asymmetric spire. No plague-doctor beak masks, which are 17th century.
- **Keep Ep 1 and Ep 2 working:** `npm run typecheck`, `npm run stills:ep01` and `npm run stills:ep02` must still render unchanged. Prove it with md5 if any kit file is touched.

## Review focus

1. **Ep 1 and Ep 2 regressions** from any kit change.
2. **The dance reading as dance.** At phone size, figures must clearly be dancing (limbs in a bouncy cycle), not flailing or fighting. Task 1's cast sheet gates it.
3. **Tone.** The dancers are weary, not laughed at. Beat 7 "It did not help" is the comic peak, aimed at the cure.
4. **Quoted words in captions.** Line 5 quotes "hot blood". The kit chunker must keep the quotes with their words.
5. **Captions out of sync** and the **55–62 s total**.

## Episode script (exact copy)

Each line is one voice clip, spoken by George.

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1518, a whole town started dancing. And couldn't stop. | In fifteen eighteen, a whole town started dancing. And couldn't stop. | Hook. The title card slams in: ribbon "A WHOLE TOWN COULDN'T STOP..." and giant "DANCING", over a mustard sunburst. Below, dancing silhouettes against a half-timbered skyline with the cathedral's single spire. |
| 2 | It began in Strasbourg, when a woman named Frau Troffea stepped outside… and began to dance. | It began in Strasbourg, when a woman named Frau Troffea stepped outside... and began to dance. | Tag "1518 · STRASBOURG" stamps in. A door opens in a half-timbered house, and Troffea (headscarf, apron) steps into the cobbled street and starts a stiff little jig. |
| 3 | She danced for days. She didn't rest. And she didn't look like she was having fun. | (same) | Troffea dancing. Behind her, a sun and moon swing across the sky as a tag counts "DAY 1 → DAY 2 → DAY 3". Her face is weary, with sweat drops. |
| 4 | Within a week, dozens had joined her. By August, some say hundreds. | (same) | The square fills, as dancers pop in row by row. The stamp "DOZENS" is crossed out by "HUNDREDS?" (the question mark is the hedge). |
| 5 | Local doctors made a diagnosis: "hot blood." The cure? More dancing. | Local doctors made a diagnosis: "hot blood." The cure? More dancing. | Two doctors in long robes and scholar caps study a scroll. The stamp "DIAGNOSIS: HOT BLOOD" lands, then "CURE: MORE DANCING". |
| 6 | So the town built a stage, hired musicians, and paid strong men to keep the dancers on their feet. | (same) | A wooden stage with a drummer, a fife player and a bagpiper. Burly men hold weary dancers upright under the arms. |
| 7 | It did not help. | (same) | Comic beat. Everything freezes, then a big brick "DID NOT HELP" stamp slams down. The fife lets out a sour note. |
| 8 | So they banned the music, and sent the dancers to a mountain shrine. In red shoes. | (same) | A crossed-out lute sign reading "NO MUSIC". Then a line of dancers in bright brick-red shoes trudges up a hill toward a small chapel. |
| 9 | By September, the dancing finally stopped. | (same) | A calendar flips to SEPTEMBER. The last dancer slows, sits on a step and exhales. The street is quiet. |
| 10 | What caused it? Historians still argue. Famine, fear… maybe a kind of mass hysteria. | What caused it? Historians still argue. Famine, fear... maybe a kind of mass hysteria. | Three cards flip up in turn: "FAMINE?", "FEAR?", "MASS HYSTERIA?". Two scholars scratch their heads over open books. |
| 11 | Five hundred years later, nobody can explain it. Some parties, you just can't leave. | (same) | Dusk in the empty square. A single red shoe sits on the cobbles. It taps once by itself. |
| — | (end card) | — | The kit `EndCard`, unchanged. |

**Sound effects:**

| Name | Prompt | Duration | Where |
|---|---|---|---|
| `slam`, `stamp`, `ding`, `whoosh` | Reuse from `public/ep01/sfx/` (copy to `public/ep03/sfx/`). | — | title, tags and stamps, end card, card flips |
| `jig` | "lively medieval drum and fife jig, short loop" | 4.0 s | beats 1, 2 and 6, quiet under the voice |
| `stomp` | "crowd of feet stomping on cobblestones, rhythmic" | 3.0 s | beat 4 |
| `sour` | "comedic sour off-key fife note" | 1.2 s | beat 7 |
| `bell` | "single distant church bell toll" | 2.5 s | beats 8 and 9 |
| `tap` | "single wooden shoe tap on stone" | 0.6 s | beat 11 |

No music bed beyond the `jig` stings.

---
