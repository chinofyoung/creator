# Weird History Ep 1 "The Great Emu War": implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task by task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A finished, about-60-second vertical Short of the Great Emu War in the vintage-poster style, narrated by George, delivered to the Creator folder with its script and post copy.

**Architecture:**
- Turn the throwaway `weird-history/` style-test project into the playlist's real Remotion project, with a shared "poster kit" (palette, textures, type, figures) that every episode reuses.
- The episode follows the Season 1 pipeline, which works:
  1. `SCRIPT.md`
  2. a Python script generates the ElevenLabs voice lines and sound effects
  3. a Python script builds `timeline.json` (frame-accurate beats)
  4. a Remotion composition reads the timeline and renders one scene per beat.

**Tech stack:**
- Remotion 4.0.548, React 19, TypeScript.
- `@remotion/google-fonts`: Anton and Oswald.
- Python 3 with the standard library only, plus ffmpeg and ffprobe.
- ElevenLabs API: TTS model `eleven_v4`, and `/v1/sound-generation` for sound effects.

**Spec:** `/Users/chinoyoung/Desktop/Creator/weird-history/docs/design.md`. Read it first.

**Reference implementations to copy patterns from (read, don't import):**
- `/Users/chinoyoung/Desktop/Creator/why-does-that-happen/episodes/ep01-onions/scripts/gen_audio.py`
- `/Users/chinoyoung/Desktop/Creator/why-does-that-happen/episodes/ep01-onions/scripts/build_timeline.py`
- `/Users/chinoyoung/Desktop/Creator/why-does-that-happen/src/components/Captions.tsx`
- `/Users/chinoyoung/Desktop/Creator/why-does-that-happen/src/episodes/ep01/`
- `/Users/chinoyoung/Desktop/Creator/weird-history/src/styles/StylePoster.tsx`: the approved test frame. It defines the look.

## Global constraints

- **Project root:** `/Users/chinoyoung/Desktop/Creator/weird-history/`.
  - Not a git repo. Run NO state-changing git commands and create no worktrees, so there are no commit steps.
  - Never write PNGs to the project root. Stills go in `docs/screenshots/`.
- **Format:** 1080x1920, 30 fps, h264 MP4. Total length 55–62 s.
- **Palette (five inks plus outline):**

  | Ink | Hex |
  |---|---|
  | cream paper | `#f3e6c8` |
  | brick red | `#b8432f` |
  | deep navy | `#1f2f5c` |
  | mustard | `#e3a92b` |
  | khaki | `#8c8a55` |
  | outline (off-black) | `#1b1a17` |

  Take the exact values from `StylePoster.tsx` if they differ, and use those everywhere. No other hues, though tints made with halftone or opacity are fine.
- **Type:** Anton for titles and hooks, Oswald for captions and tags. Load both via `@remotion/google-fonts`.
- **Safe area:** type stays out of the top 8% (y < 154), the bottom 22% (y > 1498) and the right 12% (x > 950). Key action stays out of those zones too where possible.
- **Narrator:** ElevenLabs voice `JBFqnCBsd6RMkjVDRZzb` (George).
  - Model `eleven_v4`.
  - Settings: stability 0.4, similarity_boost 0.75, style 0.5, use_speaker_boost true, speed 1.05.
- **API key:** read only from env var `ELEVENLABS_API_KEY`. Never print, log or write it. Network calls and Remotion renders need the sandbox off; `remotion.config.ts` already falls back to the Puppeteer headless shell.
- **Content:**
  - No gore and no hits shown. Emus are never shown hurt. The comedy is that the emus win.
  - No "Why Does That Happen?" text anywhere, and no GoAbroad references.
  - No host or recurring character.
- **Final deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Weird History/Season 1/Ep01 - The Great Emu War/`
  - `Ep01 - The Great Emu War.mp4`
  - `Script.md`
  - `Post copy.txt`
  - Intermediates (raw audio, test stills) stay in the project, not in Creator.

## Review focus

1. **Text in the Shorts UI zones.** Captions or titles that drift into the bottom 22% or right 12% get covered on a phone. Every still review runs with `SafeAreaGuide` on.
2. **Captions out of sync with George.** Captions must appear only while that line is spoken and never run on past the line's end. A unit test in Task 3 checks the beat frames; the reviewer checks captions in the beat stills.
3. **Emus reading as generic birds or snakes**, a weak spot from the test frame. Task 2's cast sheet is a hard review gate before any scene work.
4. **A narration take that misreads.** Numbers ("1932", "20,000", "50 kilometres an hour") can be voiced oddly. Task 3 spells numbers in words in the TTS text and keeps the digits in captions.
5. **Running over 62 s or under 55 s.** Task 3's timeline test asserts the total, and Task 6 checks it with ffprobe.

---

## Episode script (exact copy)

Each line is one voice clip, spoken by George. The **Caption** column is what appears on screen. The **TTS text** column is what's sent to ElevenLabs, when it differs from the caption.

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1932, Australia went to war… against birds. | In nineteen thirty-two, Australia went to war... against birds. | Hook. The title card slams in: ribbon "THE ARMY LOST A WAR..." and giant "TO BIRDS", sunburst behind, one emu silhouette crossing. |
| 2 | After World War One, veterans were given farmland in Western Australia to grow wheat. | (same) | Tag "1932 · WESTERN AUSTRALIA" stamps in. A farmer veteran in a slouch hat stands proudly by golden wheat rows under a big sun. |
| 3 | Then twenty thousand emus showed up. And ate it. | (same) | A horizon line fills with emus marching in. A cut to emus munching, wheat stalks vanishing, a smug emu chewing. |
| 4 | So the farmers called the army. The army sent… two soldiers. Two machine guns. And ten thousand bullets. | (same) | Major in front of a sunburst, saluting. Items pop in one by one in a row, poster-style: soldier, soldier, gun, gun, an ammo crate labelled "10,000". |
| 5 | Every time they got close, the emus split into tiny groups and ran in every direction. | (same) | Top-down map-like field. One big emu flock bursts into many small groups racing outward with speed lines. A soldier spins in confusion. |
| 6 | So they put a gun on a truck. The emus could run fifty kilometres an hour, over bumpy fields. The truck… could not. | So they put a gun on a truck. The emus could run fifty kilometres an hour, over bumpy fields. The truck... could not. | The approved test-frame composition, animated. The truck bounces, the gunner flails, and emus stream past it in a diagonal and leave it in dust. |
| 7 | The commander said the birds could face machine guns like tanks. | (same) | A poster panel: an emu drawn heroically like a WWI tank recruitment poster, with the caption plate "LIKE TANKS". |
| 8 | After about a month, the army packed up and went home. | (same) | Truck driving away to the left, small, with soldiers slumped. Calendar pages flip in a corner panel. |
| 9 | Farmers asked for help again. Several times. The army said no. | (same) | Three telegram slips stamp in one after another, each stamped "DENIED" in brick red. |
| 10 | The emus? Still there. Undefeated. | The emus? Still there. Undefeated. | A hero emu on a hilltop at sunset with the sunburst behind and a smug half-lidded look, other emus around. |
| — | (end card) | — | 3 s end card: "WEIRD HISTORY" in Anton over the sunburst, "Follow Got Everything Covered" in Oswald. No voice. |

**Sound effects** (generated with ElevenLabs sound-generation, short and comedic, mixed under the voice):

| Name | Prompt | Duration | Where |
|---|---|---|---|
| `slam` | "deep cinematic drum slam hit" | 1.0 s | title cards, beat 1 |
| `stamp` | "rubber stamp thump on paper" | 0.6 s | date tag (beat 2), DENIED stamps (beat 9) |
| `crowd` | "many large birds running, thumping feet, low drumming boom" | 3.0 s | beats 3 and 5 |
| `truck` | "old 1930s truck engine sputtering over bumpy ground" | 4.0 s | beat 6 |
| `rattle` | "distant comedic machine gun rattle that sputters out" | 1.5 s | beat 6 |
| `whoosh` | "quick cartoon whoosh" | 0.6 s | scattering, beat 5 |
| `ding` | "single bright bell ding" | 1.0 s | end card |

No music in Ep 1. The voice and sound effects carry it, and the music decision is left for later episodes.

---

### Task 6: Final render and delivery

**Files:**
- Create:
  - `out/ep01-great-emu-war.mp4`
  - `episodes/ep01-emu-war/render-report.md`
  - The deliverables folder (see Global constraints).
- Modify: `package.json`, to add `"render:ep01": "remotion render src/index.ts Ep01 out/ep01-great-emu-war.mp4 --codec=h264"`.

- [ ] **Step 1:** Run `npm run render:ep01` with the sandbox off. Expected: exit 0.
- [ ] **Step 2:** Loudness-normalise to −14 LUFS integrated, true peak −1 dBTP, using ffmpeg `loudnorm` (two-pass) with the video stream copied. Write the result to `out/ep01-great-emu-war-final.mp4`.
- [ ] **Step 3:** Verify with ffprobe.
  - Duration is between 55 and 62 s, the size is 1080x1920 at 30 fps, and the audio is AAC.
  - Extract frames at 2 s, 15 s, 30 s, 45 s and at the last 2 s into `docs/screenshots/ep01-final-*.png`, view them, and confirm they match the beat stills.
- [ ] **Step 4:** Copy the final MP4 to the deliverables folder as `Ep01 - The Great Emu War.mp4`, and copy `SCRIPT.md` there as `Script.md`.
- [ ] **Step 5:** Write `Post copy.txt` in the deliverables folder, in the same layout as Season 1's `Post copy.txt`:
  - YouTube title: "The Army Lost a War… to Birds 🐦 #shorts"
  - Description: 2 short sentences plus "Follow Got Everything Covered for more weird history."
  - Hashtags: `#shorts #history #WeirdHistory #emuwar #australia #funfacts #didyouknow`
  - Facebook Reel caption: one punchy line plus the hashtags.
  - No "#WhyDoesThatHappen".
- [ ] **Step 6:** Write `render-report.md` with the commands run, the final duration and loudness numbers, and any known weak spots.
