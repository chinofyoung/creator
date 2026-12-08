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

### Task 3: Script, voice, sound effects and timeline

**Files:**
- Create:
  - `episodes/ep01-emu-war/SCRIPT.md`: the script table above, verbatim.
  - `episodes/ep01-emu-war/lines.json`
  - `episodes/ep01-emu-war/scripts/gen_audio.py`
  - `episodes/ep01-emu-war/scripts/build_timeline.py`
  - `episodes/ep01-emu-war/scripts/test_build_timeline.py`
  - Output: `public/ep01/vo/NN.wav`, `public/ep01/sfx/<name>.wav`, `episodes/ep01-emu-war/timeline.json`, `episodes/ep01-emu-war/audio-report.md`.

**Interfaces (produces):**
- `lines.json`: `[{ "n": 1, "caption": str, "tts": str, "visual": str }, …]` for beats 1–10, plus the SFX table as `"sfx": [{ "name", "prompt", "duration" }]`.
- `timeline.json`:
  ```
  { fps: 30, width: 1080, height: 1920, totalFrames: int,
    beats: [{ n, caption, vo: "ep01/vo/NN.wav", voDurationSec, startFrame, durationInFrames, voStartFrame, sfx: [{ file, atFrame }] }],
    endCard: { startFrame, durationInFrames } }
  ```
- `build_timeline.py` exposes `plan_beats(vo_durations: list[float], fps=30, lead_in=0.3, gap=0.35, tail=0.4, end_card=3.0) -> dict` (pure, no I/O), plus a `main()` that reads the wavs with ffprobe and writes `timeline.json`.
  - Beat 1 starts at frame 0, with its voice at `lead_in`.
  - Each beat lasts `ceil((vo + gap) * fps)` frames, and the last beat adds `tail`.
  - The end card follows the last beat.

- [ ] **Step 1: Write the failing test** `test_build_timeline.py` (unittest, stdlib):
  - `test_frames_are_contiguous`: for durations `[2.0, 3.0, 4.0]`, each `startFrame` equals the previous `startFrame + durationInFrames`.
  - `test_vo_fits_inside_beat`: for each beat, `voStartFrame + ceil(voDurationSec * 30) <= startFrame + durationInFrames`.
  - `test_end_card_is_three_seconds`: `endCard.durationInFrames == 90` and `endCard.startFrame == beats[-1].startFrame + beats[-1].durationInFrames`.
  - `test_total_frames`: `totalFrames == endCard.startFrame + 90`.
- [ ] **Step 2:** Run `python3 -m unittest episodes/ep01-emu-war/scripts/test_build_timeline.py`. Expected: FAIL (import error).
- [ ] **Step 3:** Implement `plan_beats` and `main()`.
- [ ] **Step 4:** Rerun the test. Expected: 4 tests OK.
- [ ] **Step 5:** Implement `gen_audio.py`, following the Season 1 `gen_audio.py` pattern.
  - One TTS call per line, using the George voice and settings from Global constraints and the `tts` text.
  - One sound-generation call per SFX.
  - Save raw MP3s in `episodes/ep01-emu-war/scripts/raw/`.
  - Convert to 48 kHz stereo WAV, trimming silence but keeping about 0.05 s.
  - Skip any file that already exists, so reruns cost nothing. Log the characters used.
  - Run it with the sandbox off.
- [ ] **Step 6:** Run `build_timeline.py`, and assign the SFX `atFrame` values per the SFX table (`stamp` on beat 2 at its tag-in frame and on beat 9 at three evenly spaced frames).
  - Expected: `totalFrames` is between 1650 and 1860 (55–62 s).
  - If it's over, tighten `gap` to no less than 0.2. If it's still over, report back; don't cut script lines on your own.
- [ ] **Step 7:** Write `audio-report.md` with a table of beats, voice durations and frames, the total length, the characters used, and one line per clip flagging anything odd in the transcript-vs-duration check (for example, a clip much shorter than its word count suggests).

