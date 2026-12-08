# Weird History — playlist design

Status: approved 2026-12-07. Ep01 (The Great Emu War), Ep02 (The Man Who Sold the Eiffel Tower, 64.5 s) and Ep03 (The Dancing Plague of 1518, 64.7 s) were rendered and approved by the user the same day.

## Intent
Weird History is a second playlist on the Got Everything Covered channel (YouTube Shorts and Facebook Reels). Each episode tells one true, surprising story from history in about 60 seconds. The stories and the illustrations carry the playlist, not a character.

## Goals
- Tell true, well-documented stories that people want to retell.
- Give the playlist a look that is recognizable in the first second and clearly different from Season 1 (Jess, Max, Fern).
- Keep the cost of each episode in the art, not in rigging characters.

## Non-goals and anti-goals
- No host, mascot or recurring cast.
- No gore. Play stories for comedy and surprise. Tell darker stories (the Molasses Flood, the 1974 soldier) with care.
- Don't state shaky claims as fact. Say "historians think" or "the story goes" where needed.
- No "Why Does That Happen?" branding, and no GoAbroad references.

## Approaches considered
1. **One host character.** Recognizable, but it costs a rig, and the user preferred to put the effort into the events.
2. **A small cast, like Season 1.** The most fun, but the most work. Period stories also fit badly into a modern back-and-forth.
3. **Voice-over only, with strong illustrations.** **Chosen.** The narrator's voice is the personality, and the art style is the identity.

Styles tested on the same scene (Great Emu War, 1932): paper cut-out storybook, Season 1 cartoon, and **vintage poster (chosen)**. The test frames are in `docs/screenshots/`.

## Decided
- **Art style: bold vintage poster / risograph.**
  - Thick off-black ink outlines.
  - A strict palette of five inks: cream paper, brick red, deep navy, mustard, khaki.
  - Slight misregistration, halftone shading, sunburst rays and paper grain.
  - Big condensed display type: Anton for titles, Oswald for supporting text.
  - Reference: `src/styles/StylePoster.tsx`.
- **Format:** vertical 9:16, 1080x1920, about 60 seconds. Built in Remotion like Season 1.
- **Narrator: ElevenLabs "George"** (`JBFqnCBsd6RMkjVDRZzb`, middle-aged British male), chosen by the user on 2026-12-07. The delivery should be wry and dry, slightly amazed it really happened: more a deadpan friend at the pub than a documentary voice.
  - Audition settings: model `eleven_v4`, stability 0.4, similarity 0.75, style 0.5, speaker boost on, speed 1.05.
  - The auditions are in `voices/auditions/`.
- **Episode shape:**
  - Hook (0–3s): the poster title slams in.
  - Setup (3–15s): who, where and when.
  - Escalation (15–45s): 3–4 illustrated beats.
  - Twist or punchline (45–55s).
  - End card (55–60s): "Weird History", with a channel follow prompt.
- **Motion:** poster-style animation. Layers slide in, sunbursts rotate, halftone shading shifts, and figures move with simple bouncy cycles. No full character acting or lip-sync.
- **Safe area:** keep all type out of the top ~8%, the bottom ~22% and the right ~12%, where the Shorts interface sits.
- **Season 1 topics:**
  1. The Great Emu War
  2. The man who sold the Eiffel Tower
  3. The Dancing Plague of 1518
  4. The Boston Molasses Flood
  5. The War of the Bucket
  6. Napoleon's rabbit attack
  7. The London Beer Flood
  8. The Pig War
  9. Hiroo Onoda
  10. The Great Stink

## Left to the builder
- How shared parts are built: the ink palette, halftone and paper texture, figure parts, title cards and the end card.
- How each episode's illustrations and timing are put together from its script and voice track.
- Captions: whether to burn them in, and their style (they must stay inside the safe area).
- Music and sound effects.

## Known weak spots from the test frame
- The emus looked generic and their necks snake-like. Animals need their own design pass.
- The figures were cramped around the truck. Give focal figures room and use the poster's big, simple shapes.
- Rendering needs the sandbox off. `remotion.config.ts` falls back to the Puppeteer headless shell.
