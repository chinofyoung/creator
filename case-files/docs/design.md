# Still Unsolved: playlist design

Status: approved 2026-12-08 (user: "start creating episodes 1-3", build through without approval stops).

The user decided the name, the look (style test approved), the narrator (Brian) and the Season 1 list of ten cases on 2026-12-08.

## Intent
Still Unsolved is a new playlist on the Got Everything Covered channel (YouTube Shorts and Facebook Reels). It sits beside Weird History.

Each episode opens one real, still-open case in about 60 seconds. The episode shape is:
1. The hook.
2. The facts on record.
3. The clues that don't add up.
4. The leading theories.
5. The fact that nobody knows.

The case file and the narrator's voice carry the playlist. There is no character.

## Goals
- Pick real mysteries people want to talk about and argue over in the comments.
- Use a look that viewers recognise in the first second and that is clearly different from Weird History. Weird History is bright poster and comedy; Still Unsolved is a hushed noir dossier.
- Reuse the Weird History pipeline (audio, timeline, review and render steps). Put the effort into the case-file art.

## Non-goals and anti-goals
- No host, mascot, recurring cast or on-screen detective.
- **No horror, gore or true-crime sensationalism.** Victims are treated soberly. Cases have no victims, or victims long in the past. Avoid recent violent crimes and cases whose families are still campaigning.
- **Stick to the record, not the legend.** Label famous embellishments as legend, or leave them out. One example is the Mary Celeste's "half-eaten meals", which come from Conan Doyle's fiction. Theories are introduced as theories ("one theory says…", "some believe…"). No episode claims to solve the case.
- Never use the title "Unsolved Mysteries" (an existing TV show). No GoAbroad references, no "Why Does That Happen?" text, and no Weird History branding.

## Approaches considered
1. **Reuse Weird History's poster style and George.** Cheapest, but the two playlists would blur together.
2. **New look and voice on the same pipeline.** **Chosen.** It costs one style test and one voice audition, then the build process is unchanged.
3. **New look plus a new format** (investigation-board scenes built clue by clue). The most distinctive, but it needs more new kit work. Parts of it (red string between clues) are folded into option 2 as a motif.

## Decided
- **Name: Still Unsolved.** Title card form: "STILL UNSOLVED · CASE 01".
- **Look: noir case-file.**
  - The setting is a cold-case dossier on a near-black desk under a warm desk lamp, with a heavy vignette, film grain and paper fibres.
  - Manila folders, typed index cards and sheets.
  - Evidence prints are duotone, slate halftone illustrations with white borders, paper clips and pins. Strong silhouettes and fog. Never photoreal, and never real photos of real people.
  - Palette: INK #121417, SLATE #1c2530, SLATE_MID #3d4b5a, FOG #8e9ba6, MANILA #e6d8b8, MANILA_SHADE #c8b48a, PHOTO #efe9dc, RED #b0261c.
  - RED is the only accent. It is used for string, pins, stamps, marker notes and the caption keyword.
  - Type:
    - Big Shoulders Stencil 800 for titles and stamps.
    - Special Elite for typewriter labels.
    - Oswald 700 for caption pills, with one red keyword.
    - Permanent Marker for handwritten notes.
  - Reference: `src/noir/kit.tsx`, `src/noir/scenes.tsx`, `docs/screenshots/noir-style-{hook,beat}.png`.
- **Narrator: ElevenLabs "Brian"** (`nPczCjzI2devNBz1zQrb`), a deep, measured American storyteller, chosen 2026-12-08.
  - Settings: model `eleven_v4`, stability 0.45, similarity 0.75, style 0.35, speaker boost on, speed 1.0.
  - Delivery is hushed and intrigued, as if reading the file aloud late at night. It is not a horror trailer.
  - Auditions are in `voices/auditions/`.
- **Format:** vertical 9:16, 1080x1920, 30 fps. Target 55–62 s, with up to 66 s accepted. Built in Remotion in this project. Its node_modules is symlinked to `../weird-history/node_modules`; Remotion 4.0.548.
- **Episode shape:**
  - Hook (0–4 s): a stencil title thuds onto the folder, the case tab is typed in, and an UNSOLVED stamp lands.
  - The record (4–20 s): who, where and when, as typed facts and an evidence print.
  - The clues (20–40 s): 2–3 exhibits pinned and linked with red string. One "doesn't add up" detail gets the marker treatment.
  - The theories (40–52 s): 2–3 theories on index cards, each stamped "UNPROVEN" or crossed out.
  - The close (52–57 s): "To this day, no one knows." The folder closes and the CASE OPEN stamp lands.
  - End card (57–60 s): the "Still Unsolved" card with a channel follow prompt.
- **Motion:**
  - Slow, deliberate desk motion: a gentle camera drift and push-in over the folder.
  - Prints slide in and settle with a small rotation, stamps thud, red string draws itself between pins, and typewriter text types on.
  - The lamp light flickers subtly.
  - No character acting.
- **Captions:** burned in as Oswald pills with one red keyword, inside the safe area.
- **Safe area:** no type at y<154, y>1498 or x>950. The caption pill must respect x<950 (the style test's hook pill ran past it, so fix that in the kit).
- **Sound:**
  - Dialog first: narration always dominates the mix.
  - No constant room tone or rain bed. It was removed 2026-12-08 because the user found it too noisy.
  - Scene beds at most about 0.12. Foley and stings stay clearly below the voice.
  - Foley: paper slides, typewriter clicks, stamp thuds, a pin push, a folder close.
  - Loudness −14 LUFS, true peak ≤ −1.0 dBTP, using the Weird History two-pass loudnorm method.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Still Unsolved/Season 1/EpNN - <Title>/`, containing the MP4, `Script.md` and `Post copy.txt`, plus a small phone preview.
- **Season 1 cases:**
  1. The Mary Celeste (1872)
  2. The Lost Colony of Roanoke (1590)
  3. The Voynich Manuscript
  4. The Flannan Isles Lighthouse (1900)
  5. D.B. Cooper (1971)
  6. The Wow! Signal (1977)
  7. Amelia Earhart (1937)
  8. The Max Headroom Hijacking (1987)
  9. Kryptos
  10. The Oak Island Money Pit

## Left to the builder
- How the shared kit grows out of the style test. Ep01 adds:
  - Animated versions of the desk, folder, print, string, stamp and caption parts.
  - The hook title sequence, the theory card, the folder close and the end card.
- Each episode's evidence illustrations, built as duotone scenes.
- Episode audio, timeline and render scripts, adapted from `../weird-history/episodes/*/scripts` (gen_audio.py, build_timeline.py) and `scripts/render_beat_stills.mjs`.
- SFX generation prompts.

## Known risks
- Fonts load from Google at render time, so renders need network access.
- Text at 27–34 px only just reads on a phone. Keep exhibit labels at 32 px or larger.
- In detail-only illustrations, the evidence relies on red marker to read, so design each print around one clear silhouette.
