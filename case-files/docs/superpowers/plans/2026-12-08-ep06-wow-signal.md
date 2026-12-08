# Still Unsolved Ep 6 "The Wow! Signal": implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task by task.

**Goal:** A Still Unsolved Short of about 60 seconds on the 1977 Wow! signal, delivered with its script and post copy.

**Architecture:**
- Reuse the animated noir kit (`src/kit/`, `public/shared/sfx/`).
- Copy the audio pipeline from `episodes/ep03-voynich/scripts/`.
- Copy the composition pattern from `src/episodes/ep03/`. Do not import from it.
- There are no mid-build gates.

**Spec:** `docs/design.md` (approved).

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
  - RED `#b0261c`

  RED is the only accent: string, pins, stamps, marker notes, the caption keyword, and the red circle and "Wow!" on the printout. The original was in red pen, which fits the palette.
- **Type:**
  - Big Shoulders Stencil 800 for titles and stamps.
  - Special Elite for typewriter labels.
  - Oswald 700 for caption pills, with one red keyword.
  - Permanent Marker for notes, including the "Wow!".
  - Exhibit labels are at least 32 px.
  - The printout uses a monospace/typewriter look in Special Elite.
- **Safe area:** no type at y<154, y>1498 or x>950. The caption pill must end at x≤950. Stamps stay at least 20 px clear of x 950.
- **Evidence prints:**
  - Duotone slate halftone illustrations, each with one clear silhouette.
  - Never photoreal and never portraits. Jerry Ehman appears only as a typed name.
  - The printout is our own recreation. The characters "6EQUJ5" are the famous sequence, but the surrounding columns are invented filler.
- **Tone:** curious, not sensational. Never claim it was aliens.
- **Voice:** Brian (`nPczCjzI2devNBz1zQrb`), eleven_v4, stability 0.45, similarity 0.75, style 0.35, speaker boost on, speed 1.0.
- **API key:** read it from `ELEVENLABS_API_KEY` only and never print it. Turn the sandbox off for network calls and renders.
- **Never include:** "Unsolved Mysteries" as a title, GoAbroad references, "Why Does That Happen?", Weird History branding, a host, or horror.
- **Accuracy:** stick to the record. Hedge the 2024 hydrogen-cloud study as "one recent study suggests".
- **Facts:**
  - On 15 August 1977, the Big Ear radio telescope recorded a strong narrowband signal. Big Ear was run by Ohio State University near Delaware, Ohio, and was used for a SETI survey.
  - A few days later, volunteer astronomer Jerry Ehman reviewing the computer printout circled the sequence "6EQUJ5" in red and wrote "Wow!" beside it.
  - The signal lasted about 72 seconds. That is the time Big Ear's fixed beam took to sweep past a point in the sky as Earth rotated, so it is consistent with a source fixed in the sky.
  - Its frequency was near 1420 MHz, the hydrogen line. Some SETI scientists had suggested this frequency as a natural channel for interstellar signals.
  - It came from the direction of the constellation Sagittarius.
  - Repeated searches, by Ehman, others, and the VLA, never detected it again.
  - Proposed explanations include terrestrial interference, a natural astrophysical source, and an extraterrestrial transmission. None is confirmed.
  - A 2024 study proposed a sudden brightening of a cold hydrogen cloud. It is not confirmed.
  - Big Ear was demolished in 1998.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Still Unsolved/Season 1/Ep06 - The Wow! Signal/` containing `Ep06 - The Wow! Signal.mp4`, `Script.md` and `Post copy.txt`. Also `out/ep06-preview-small.mp4`. The "!" is a valid filename character on macOS; quote paths.
- **Screenshots:** PNGs go only in `docs/screenshots/`.

## Review focus

1. **The circled "6EQUJ5" and the red "Wow!" printout lands** as the signature visual.
2. **Accuracy and hedging.** No claim of aliens, and the 2024 study is hedged.
3. **The look and motion match Ep 1–5,** and the kit is reused.
4. **Caption sync,** the safe area, and CASE OPEN landing just after the last word.
5. **Filenames with "!" work** end to end: render, loudnorm, copy and preview.

---

## Episode script (exact copy)

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1977, a radio telescope caught a signal from deep space. It has never been heard again. | In nineteen seventy-seven, a radio telescope caught a signal from deep space. It has never been heard again. | Hook. Typed "STILL UNSOLVED · CASE 06". Stencil title "THE SIGNAL FROM SPACE" thuds in. A print of the Big Ear telescope under a starry sky slides in, and the UNSOLVED stamp lands. |
| 2 | It came from Big Ear, a radio telescope run by Ohio State University. | (same) | The tab types "CASE NO. 1977-08 · BIG EAR". A print of Big Ear: a vast flat reflector field with a tilted reflector wall. Typed card "BIG EAR · OHIO STATE UNIV." |
| 3 | Days later, volunteer astronomer Jerry Ehman was checking the computer printouts. | (same) | A print of a stack of fanfold computer printout on a desk under a lamp. Typed card "J. EHMAN · VOLUNTEER ASTRONOMER". No portrait. |
| 4 | He spotted a burst so strong, he circled it and wrote one word: Wow! | (same) | Close-up printout card: columns of characters with "6EQUJ5" running down one column. A red marker circle draws around it, then "Wow!" is written beside it in red. Keyword "WOW!". |
| 5 | It lasted seventy-two seconds, exactly as long as Big Ear could watch one spot in the sky. | (same) | Typed card "DURATION · 72 SECONDS". A small sky-sweep diagram print showing the beam passing a fixed point. |
| 6 | And it sat right at the frequency of hydrogen, a channel some scientists thought aliens might use. | (same) | Typed card "1420 MHz · HYDROGEN LINE". Marker note "WHY HERE?". Keyword "HYDROGEN". |
| 7 | It seemed to come from the direction of Sagittarius. | (same) | Star chart print of the Sagittarius constellation, with a red pin at the source area. Typed tag "SAGITTARIUS". |
| 8 | Astronomers listened to that spot again and again. It never came back. | (same) | Three small search slips ("1977", "1995", "2012") pinned in a row. Each gets a "NO SIGNAL" stamp, one after another. |
| 9 | Was it interference from Earth? Something natural in space? Or a message from someone out there? | (same) | Three theory cards slide in: "THEORY 1 · EARTH INTERFERENCE", "THEORY 2 · NATURAL SOURCE", "THEORY 3 · A MESSAGE". Each is stamped "UNPROVEN". |
| 10 | One recent study suggests a flare from a hydrogen cloud. But no one has proven it. | (same) | A typed slip "2024 STUDY · HYDROGEN CLOUD?", stamped "UNPROVEN". |
| 11 | Big Ear is gone now. But the Wow! signal has never been explained. | Big Ear is gone now. But the Wow signal has never been explained. | An empty-field print with a "DEMOLISHED 1998" tag. Pull back to the folder with all exhibits strung together. The folder closes, and CASE OPEN lands just after the last word. |
| — | (end card) | — | The kit `EndCard`, unchanged. |

**SFX:**

| Name | Source or prompt | Where |
|---|---|---|
| shared foley | Reuse `public/shared/sfx/` | Throughout |
| `ep06/static` | "soft radio static hiss with faint warble, steady, continuous, loopable" (5.0 s) | Bed on beats 1, 2, 5–8 and 10 (about 0.2) |
| `ep06/printer` | "1970s dot matrix line printer printing, short burst" (2.0 s) | Beat 3, under the printout |
| `ep06/tone` | "single clean electronic radio tone swelling and fading, eerie but soft" (2.5 s) | Beat 4, under the circle (about 0.4) |

---

### Task 1: Ep 6 evidence art and a kit sheet

**Files:** create the following scenes in `src/kit/scenes/wow*.tsx`, split if a file goes over about 350 lines, and append re-exports to the index:
- BigEarNight
- BigEarField
- PrintoutStack
- WowPrintout (`circle` 0..1, `note` 0..1; exports the anchor for the 6EQUJ5 column)
- SkySweep
- SagittariusChart
- EmptyField

Create `src/KitSheetEp06.tsx`, register it in Root, and add `"still:kit06": "remotion still src/index.ts KitSheetEp06 docs/screenshots/kit-sheet-ep06.png"`.

Steps:
1. Build the scenes in the Ep 1–5 duotone style.
2. Verify:
   - Run typecheck.
   - Run `still:kit06`, view it, and iterate.
   - Confirm the earlier kit sheet's md5 is unchanged.
3. Report.

### Task 2: Ep 6 voice, sound effects and timeline (runs in parallel)

In `episodes/ep06-wow-signal/`, create:
- `SCRIPT.md`
- `lines.json`
- `scripts/` (copied from Ep 3)
- `timeline.json`
- `audio-report.md`
- `ep06-narration-preview.mp3`

Output goes to `public/ep06/`. Use the same audio rules as Ep 4.

Build the timeline at gap 0.25 with extra_gaps `{4: 0.6, 11: 0.8}`. Keep it at or under 1980 frames.

### Task 3: Composition and scenes 1–6

Create `src/episodes/ep06/` containing `Ep06.tsx`, `timeline.ts`, `scenes/Beat01Hook.tsx` … `Beat06Hydrogen.tsx` and `scenes/parts/`.

- Register Ep06 in Root and add `stills:ep06`.
- Build scenes 1–6, with placeholders for 7–11.
- In beat 4, the circle and "Wow!" draw on cue, after the column is visible.
- Verify with stills.

### Task 4: Scenes 7–11

Create these beats and swap them in:
- `Beat07Sagittarius.tsx`
- `Beat08NeverAgain.tsx`
- `Beat09Theories.tsx`
- `Beat10Study.tsx`
- `Beat11Unexplained.tsx`

Rules:
- Use SLOW_CAMERA for beats 10 and 11.
- Folder close: leave room for the cover swing, and never hold near 0.5.
- CASE OPEN uses dropScale ≈1.3 and lands just after "explained". Move its cue if needed.

Verify with stills, including the swing.

### Task 5: Final render and delivery

- **Render:** add `"render:ep06": "remotion render src/index.ts Ep06 out/ep06-wow-signal.mp4 --codec=h264"`.
- **Loudness:** use the same method as Ep 4.
- **Checks:** run ffprobe and save 5 final frames.
- **Post copy (`Post copy.txt`):**
  - Title: "A Signal From Space That Never Came Back #shorts"
  - Description: 2 true, hedged sentences, then "Follow Got Everything Covered for more unsolved mysteries."
  - Hashtags: `#shorts #mystery #unsolved #StillUnsolved #wowsignal #space #didyouknow`
  - A Facebook caption.
- **Deliverables:** the MP4, `Script.md`, Post copy, `render-report.md`, and a preview under 30 MB.
