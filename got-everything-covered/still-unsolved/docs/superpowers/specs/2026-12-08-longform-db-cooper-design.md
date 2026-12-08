# Still Unsolved Longform 01: "D.B. Cooper: The Man Who Jumped"

Status: the user chose D.B. Cooper on 2026-12-08 and said "continue until the episode is done". Build straight through to delivery, with no approval stops. The calls listed below are the controller's.

## Intent
The first widescreen longform video for the Still Unsolved playlist on Got Everything Covered, made for YouTube's main feed. It is a deep dive into the 1971 NORJAK hijacking, which the Ep05 short covered in 60 seconds. The longform tells the full story: the flight, the jump, the manhunt, the money found in 1980, the theories, and the FBI stepping back in 2016. It reuses the Weird History longform pipeline (LF01/LF02) with the Still Unsolved look and voice.

## Goals
- A story of about 10 minutes (8:30–11:00 accepted) that people watch to the end, with a cold-open hook and five chapters.
- It must look like Still Unsolved, as set out in `docs/design.md`:
  - a noir case-file dossier on a dark desk under a lamp
  - duotone slate halftone evidence prints
  - red only for string, pins, stamps and marker notes
  - Big Shoulders Stencil, Special Elite, Oswald and Permanent Marker type
  - the Brian narrator, hushed and measured
- Stick to the record. Every claim is checked, legends are labelled as legends, and theories are presented as theories.

## Non-goals and anti-goals
- No true-crime sensationalism and no horror.
- **No accusations against real named people.** Suspects may be named only if they're widely reported and documented, framed as "investigated" or "named by", and paired with what ruled them out or left them unproven. Living people stay unnamed, apart from the flight crew's public roles.
- No photoreal art and no real photos of real people. The FBI composite is drawn as a stylised noir sketch, clearly an illustration.
- No Weird History look, branding or George voice.
- The build must not break the Shorts. Another session is building Ep07–Ep10 in this project at the same time, so these are off limits: `src/Root.tsx`, `src/index.ts`, `package.json`, every existing file under `src/`, and `episodes/ep*` / `public/ep*`.

## Approaches considered
1. **A separate longform entry point in case-files (`src/longform/index.ts`).** It gets a widescreen noir kit, reuses the noir palette, fonts and paper components by import, and copies the LF02 audio and timeline pipeline. **Chosen**, because it's the same pattern as LF01 and leaves the Shorts and the parallel session untouched.
2. Build inside weird-history's longform. Rejected: the wrong identity, and it would mix two playlists.
3. Scale the vertical Shorts scenes up to 16:9. Rejected: the wrong composition and pacing for longform.

## Decided (controller's calls)
- **Format:** 1920×1080, 30 fps, H.264, loudness −14 LUFS with TP ≤ −1.0 dBTP.
- **Narrator:** Brian `nPczCjzI2devNBz1zQrb`, eleven_v4, stability 0.45, similarity 0.75, style 0.35, speaker boost on, speed 1.0.
- **Structure:**
  - **Cold open:** the jump into the rain, then the money on the riverbank nine years later.
  - **Title:** "D.B. COOPER" with the subtitle "THE MAN WHO JUMPED" and the typed tab "STILL UNSOLVED · CASE FILE".
  - **Chapters:** each opened by a manila folder-tab card.
    1. THE FLIGHT
    2. THE JUMP
    3. THE MANHUNT
    4. THE MONEY
    5. THE SUSPECTS
  - **Close:** "To this day…", then the folder closes and the CASE OPEN stamp lands.
  - **End card:** a widescreen version of the Still Unsolved end card.
- **Captions:** none burned in. The Shorts burn captions in, but a longform relies on YouTube subtitles, the same as LF01 and LF02.
- **Visual spine:**
  - One evidence board that fills up chapter by chapter, with red string linking exhibits: the ticket, the note, the tie, the money, the map and the composite sketch. It returns at each chapter's end.
  - Inside each chapter, evidence prints push in to full-frame duotone scenes: the 727 in the rain, the open aft stairs over the forest, the search teams, Tena Bar.
- **Sound:** a rain and room-tone bed, foley (paper, typewriter, stamp, pin, string, folder, jet hum, wind at the stairs), and a low noir music bed from ElevenLabs ducked under the voice. The VO is loudnormed per clip to −16 LUFS, as in LF02.
- **Lessons carried over from LF02:**
  - Use Node 22.
  - Contact sheets at the 15/50/85% frames.
  - Hedge tags stay on screen for the whole line.
  - Mirrored-text checks.
  - Render the audio WAV and the muted video separately, with `--timeout=120000`.
  - Check disk space before rendering.
- **Locations:**
  - Code: `src/longform/` (entry point, kit, figures, `dbc/`).
  - Episode data: `episodes/lf01-db-cooper/`.
  - Assets: `public/lf01/`.
  - Ledger: `docs/superpowers/sdd-lf01/`.
  - Screenshots: `docs/screenshots/lf01-*`.
- **Deliverables:** in `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Still Unsolved/Longform/01 - D.B. Cooper/`:
  - `D.B. Cooper - The Man Who Jumped.mp4`
  - `Thumbnail.png` (1280×720)
  - `Script.md`
  - `YouTube copy.txt`
  - a phone preview under 28 MB

## Left to the builder
- The script wording within the research and fact rules: Task 1 writes it, and the controller rules on it.
- How each beat is broken down visually.
- The widescreen kit pieces.
- The figure and prop designs.
