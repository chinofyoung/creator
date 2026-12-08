### Task 5: Final render and delivery

**Files:**
- Modify `package.json`: add `"render:ep02": "remotion render src/index.ts Ep02 out/ep02-eiffel-tower-con.mp4 --codec=h264"`.
- Create the deliverables (see Global constraints) and `episodes/ep02-eiffel-tower/render-report.md`.

- [ ] **Step 1:** Render with no guides.
- [ ] **Step 2:** Run two-pass loudnorm to −14 LUFS, with a true peak at or below −1 dBTP as measured on the encoded file.
- [ ] **Step 3:** Verify with ffprobe (55–62 s, 1080x1920 at 30 fps, AAC). Extract 5 frames to `docs/screenshots/ep02-final-*.png` and view them.
- [ ] **Step 4:** Copy the MP4 and `Script.md` to the deliverables folder.
- [ ] **Step 5:** Write `Post copy.txt` in the Ep 1 layout:
  - YouTube title: "He Sold the Eiffel Tower… Twice 🗼 #shorts"
  - Description: 2 true sentences plus "Follow Got Everything Covered for more weird history."
  - Hashtags: `#shorts #history #WeirdHistory #eiffeltower #paris #conman #funfacts #didyouknow`
  - A Facebook caption: one punchy line plus the hashtags.
- [ ] **Step 6:** Write the render report, and also make a compressed copy under 30 MB at `out/ep02-preview-small.mp4` (h264 CRF ~30, AAC 96k) so it can be sent to a phone.

## Global constraints

Everything in the Ep 1 plan's **Global constraints** section applies verbatim:
- not a git repo, so no git commands and no worktrees
- 1080x1920 at 30 fps, total 55–62 s
- the `ink` palette (paper `#f2e6c8`, brick `#b73a2b`, navy `#1d2c4d`, mustard `#e5a52e`, khaki `#9a8f56`, outline `#19151a`, plus skin `#efc59a` and navy2 `#2b4073`), and no other hues
- Anton for titles, Oswald for captions and tags
- the safe area (top y<154, bottom y>1498, right x>950)
- the George voice and settings
- the API key from the environment only, and the sandbox off for network and renders
- no "Why Does That Happen?" text, no GoAbroad references, no host

These are the Ep 2 specifics:
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Season 1/Ep02 - The Man Who Sold the Eiffel Tower/`, containing `Ep02 - The Man Who Sold the Eiffel Tower.mp4`, `Script.md` and `Post copy.txt`.
- **Content:**
  - Playful heist tone. Lustig is a charming rogue.
  - Don't present unsettled details as fact. Avoid the exact sum paid and the exact number of dealers, since sources differ, and say "a few weeks later"-style vagueness only where the script does.
  - The tower must be recognizably the Eiffel Tower: three tiers, a lattice and arches. Draw it in poster style as an original illustration. It is a public landmark; no logos.
- **Keep Ep 1 working:** `npm run typecheck`, `npm run stills:ep01` and `Ep01` must still render unchanged.

## Review focus

1. **Ep 1 regressions.** Any kit change (Captions, TitleCard, figures) must leave Ep 1's stills identical. Task 1 re-renders two Ep 1 stills and compares them.
2. **The Eiffel Tower reading wrong at phone size.** The tower silhouette is the episode's identity. Task 1's cast sheet gates it.
3. **Quoted lines in captions.** Line 5 is a quotation. The quote marks must render in Oswald and the chunker must keep quotes with their words.
4. **Captions out of sync** and the **55–62 s total**, as in Ep 1.
5. **The bribe beat reading as an endorsement.** Beat 7 is a twist joke; keep it clearly comedic.

---

## Episode script (exact copy)

Each line is one voice clip, spoken by George.

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1925, a man sold the Eiffel Tower. Then he sold it again. | In nineteen twenty-five, a man sold the Eiffel Tower. Then he sold it again. | Hook. The title card slams in: ribbon "HE SOLD THE EIFFEL TOWER..." and giant "TWICE", with a navy sunburst behind the tower silhouette. |
| 2 | His name was Victor Lustig. He was a con man. | (same) | Tag "1925 · PARIS" stamps in. Lustig, dapper in a pinstripe suit, fedora and cane, tips his hat with a wink in front of a Paris skyline. |
| 3 | He read in the paper that the tower was rusting, and cost a fortune to repair. | (same) | Lustig behind an open newspaper. The headline panel reads "TOWER IN NEED OF REPAIRS", and the tower drips rust flakes. |
| 4 | So he forged some government papers, and invited scrap metal dealers to a fancy hotel. | (same) | An official-looking letter gets a wax seal and a "MINISTRY" stamp. Cut to a grand hotel suite with chandeliers; 4–5 dealers in bowler hats sit around a table. |
| 5 | "Paris is selling the tower for scrap," he told them. "Seven thousand tons of iron. Top secret." | "Paris is selling the tower for scrap," he told them. "Seven thousand tons of iron. Top secret." | Lustig at the head of the table, finger to his lips. A blueprint of the tower is unrolled, with "7,000 TONS" stamped across it. Dealers lean in, eyes like coins. |
| 6 | One dealer, André Poisson, wanted it badly. But his wife was suspicious. | One dealer, André Poisson, wanted it badly. But his wife was suspicious. | Poisson, round and eager, grins. His wife, arms crossed, raises one eyebrow beside him. |
| 7 | So Lustig confessed he was a crooked official… and asked for a bribe. Now they believed him. | So Lustig confessed he was a crooked official... and asked for a bribe. Now they believed him. | Lustig leans in and whispers. A small envelope slides across the table. Poisson and his wife look at each other and nod: "Of course!" |
| 8 | Poisson paid for the tower, plus the bribe. And Lustig caught the next train out of town. | (same) | A briefcase stuffed with banknotes snaps shut. A steam train pulls out with Lustig waving from the window, and the tower recedes. |
| 9 | Poisson was too embarrassed to tell the police. | (same) | Poisson alone with a "SOLD" deed that crumbles. He hides his face under his hat. A police poster on the wall stays blank. |
| 10 | So Lustig came back, and tried to sell it again. This time, the police heard. He escaped anyway. | So Lustig came back, and tried to sell it again. This time, the police heard. He escaped anyway. | Lustig returns at a second table, then police whistles and gendarmes burst in, but the chair is empty and spinning. Lustig's hat floats away out of a window. |
| 11 | The Eiffel Tower? Still standing. Still not for sale. | The Eiffel Tower? Still standing. Still not for sale. | The tower stands heroic at sunset with a sunburst, and a small "NOT FOR SALE" sign hangs on its base. |
| — | (end card) | — | The Ep 1 `EndCard`, unchanged. |

**Sound effects** (ElevenLabs sound-generation):

| Name | Prompt | Duration | Where |
|---|---|---|---|
| `slam` | Reuse `public/ep01/sfx/slam.wav` (copy it to `public/ep02/sfx/`). | — | Title, beat 1 |
| `stamp` | Reuse the Ep 1 stamp. | — | Beat 2 tag, beat 4 ministry stamp, beat 5 "7,000 TONS" |
| `ding` | Reuse the Ep 1 ding. | — | End card |
| `paper` | "newspaper rustle and page snap" | 1.0 s | Beat 3 |
| `chime` | "sparkly cash register cha-ching" | 1.2 s | Beat 8, briefcase |
| `train` | "old steam train whistle and chugging departure" | 3.0 s | Beat 8 |
| `whistle` | "french police whistle blasts, comedic" | 1.5 s | Beat 10 |
| `whoosh` | Reuse the Ep 1 whoosh. | — | Beat 10, hat flying out |

No music.

---

