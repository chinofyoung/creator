# Pip's Bible Stories, Ep01 "In the Beginning": design

Date: 2026-12-10. Status: ready for approval (builder check done).

## Intent and why

**Pip's Bible Stories** is a new YouTube channel that tells the story of the Bible to kids aged about 4–8. It runs in story arcs (playlists), about 65 episodes from Genesis to Acts, with Christmas and Easter specials released on season. Episode 1 tells the Creation story. It sets the look, sound and format every later episode reuses, so getting the building blocks right matters as much as the episode itself.

The channel's quiet message comes from Matthew 10:29–31: God cares about small things, so *you matter too*. The mascot, Pip the sparrow, carries that message.

## Goals

- A finished ~5–6 minute 16:9 episode covering Genesis 1:1–2:3 (all seven days), in the locked paper diorama style, narrated by Maria Moody, with Pip asking the questions kids are thinking.
- Big idea: **God made everything, and it was very good, including you.**
- Faithful to the text. Every claim about what God made, and in what order, follows Genesis 1:1–2:3 (World English Bible, public domain). Direct quotes ("Let there be light") are word for word from the WEB.
- Reusable building blocks for every later episode: Pip as a puppet, the human-character rig, the paper-piece pipeline, the title and end cards, and the audio pipeline.
- Deliverables: the episode MP4, one Short, a thumbnail, the script and YouTube copy.

## Non-goals

- The Garden of Eden, the serpent and the Fall. Those are Episode 2. Episode 1 ends at Day 7 (Genesis 2:3).
- Science-versus-faith debates, or how long the "days" were. The episode tells the story as the Bible tells it, without arguing.
- Denominational teaching beyond the text.
- Christmas or other episodes. Only Ep01 and its Short.

## Anti-goals (a failure even if it technically works)

- **Depicting God as a person.** God is only ever shown as light: warm glow, rays, light sweeping across the page. Never a figure, face, hands or an old man in the clouds.
- **Anything frightening.** The dark "before" is calm and quiet, never scary: no ominous music, no rumbling SFX, no sudden loud moments.
- **Pip upstaging the story.** Pip reacts and asks; the narrator tells. Pip never speaks for God, never gets a quote from Scripture wrong for a joke, and is never a symbol of God or the Holy Spirit.
- **Fast, busy, loud kids' TV.** Calm, warm pacing for young kids. No frantic cutting.
- **Immodest framing on Day 6.** See Adam and Eve below.
- **Sound that buries the voice.** The narration must clearly dominate the mix.

## Constraints

- **Style (locked):** the layered paper diorama. References: `kids-bible/style-frames/a-paper-diorama.html` (Creation scene), `a-paper-diorama-people.html` (people), and the renders in `docs/screenshots/kids-bible-styles/`. Generator scripts that drew them: `kids-bible/generators/`.
- **Characters (locked):**
  - Pip: `kids-bible/characters/pip-sheet.html` and `kids-bible/generators/pip-gen.py` (one `pip(...)` function with view, expression, wings, beak and scarf parameters). Render: `docs/screenshots/kids-bible-characters/pip-sheet.png`.
  - Human rig rules: `kids-bible/characters/human-cast-noah-sheet.html` and `kids-bible/generators/noah-sheet-gen.py`, including the construction rules (three-piece arms, pivots, hand poses, expression changes, shadows always falling the same way). Render: `docs/screenshots/kids-bible-characters/human-cast-noah-sheet.png`.
  - People have an Ancient Near East look: warm olive and brown skin, dark hair, earthy dyed colours.
- **Voices (locked):** ElevenLabs `eleven_v4`, both shared-library voices used by ID. Auditions and the generator script are in `kids-bible/voices/`.
  - Narrator: Maria Moody `wGcFBfKz5yUQqhqr0mVy`. Starting settings: stability 0.55, similarity 0.8, style 0.25, speed 0.92, speaker boost on.
  - Pip: Teddy Twinkle `XjGYkUkzth8BPs29fmcV`. Starting settings: stability 0.3, similarity 0.75, style 0.6, speed 1.05, speaker boost on.
  - The builder may tune these settings by listening, and records the final values.
- **API key:** `ELEVENLABS_API_KEY` from env only, never printed.
- **Frame:** 1920×1080, 30 fps. Short: 1080×1920.
- **Tech:** Remotion 4.0.548 (same as the other projects), React 19, TypeScript, Python 3, ffmpeg. Node 22 first on PATH.
- **Mix (dialog-first, standing rule):** no constant ambient bed at all. Music bed at most 0.12 and ducked under VO. Paper SFX (rustles, soft pops when pieces land) clearly below the voice, never spiking over narration. Check by ear or RMS after loudnorm that the VO dominates.
- **Git:** no state-changing git commands unless the user says so.
- **Screenshots and PNG renders:** only in `docs/screenshots/` (prefix `ep01-`), never the project root.
- **YouTube:** the channel is "Made for Kids". Post copy must suit that (no calls to comment, no external links aimed at kids).

## Approaches considered

1. **Live SVG in Remotion.** Turn the generators into React components and animate the vector shapes live. The most flexible and crisp, but every moving piece recomputes its paper filters (grain, edge wobble, shadows) every frame. Every art agent flagged this as slow, and over 5–6 minutes the render cost is too high.
2. **Pre-rendered paper pieces (chosen).** Render each piece once (hill, sun, tree, Pip's wing, Adam's forearm) to a transparent PNG with the paper effects baked in, then move those images in Remotion like a real paper puppet show. Fast renders, and the look matches the style frames exactly. The cost: a piece can't change shape mid-shot (a hill can't morph), so growth is done by scale, reveal masks, or swapping between pre-rendered states.
3. **Fully pre-made scenes.** Render whole scenes as finished clips and cut them together. Fastest, but stiff, and timing Pip's reactions and lip-sync to the audio becomes hard.

**The user picked approach 2** (2026-12-10).

## Decisions

### Project location and layout (my call)

- Follow the repo convention `<channel-slug>/<playlist-slug>/`. The channel folder is `pips-bible-stories/`. One Remotion project serves every episode of the main series: `pips-bible-stories/bible-stories/`. Arcs are playlists on YouTube, not separate projects.
- Move the existing `kids-bible/` contents (style frames, characters, generators, voices, docs) into `pips-bible-stories/`. Style frames, character sheets and generators go to `pips-bible-stories/design/`, voices to `pips-bible-stories/bible-stories/voices/`, and this spec and later plans to `pips-bible-stories/bible-stories/docs/superpowers/`. Update the paths written inside VOICES.md and the generators if they point at old locations.
- Add `pips-bible-stories/*` to the root `package.json` workspaces glob.
- Deliverables: `output/Pip's Bible Stories/Bible Stories/Season 1/Ep01 - In the Beginning/`. Channel art (later) goes to `output/Pip's Bible Stories/Channel Art/`.

### Paper-piece pipeline

- Port the Python SVG generators into a piece-export step. Each piece is drawn as SVG with the established paper filters, then rendered once to a transparent PNG at 2× scene scale, so the camera can push in without blur.
- Each piece ships with metadata: pivot point, anchor, size and draw order, stored alongside it (for example a `pieces.json`).
- Paper grain must be locked to each piece (baked into its PNG), so it doesn't "swim" when the piece moves.
- Drop shadows: the soft shadow each paper layer casts is either baked into the piece or added as a cheap separate blurred-silhouette layer. Shadows always fall the same way regardless of piece rotation (Noah-sheet rule 4).
- Big static backgrounds can be one pre-rendered plate per scene.

### Puppets

- **Pip:** each part is its own piece: body, belly, head, cap, tuft, eyes (open, wide, happy, squeeze and half variants), brows, upper beak, lower beak, wings L/R, tail, feet modes, scarf and scarf end. Remotion animates their transforms. The six sheet expressions are presets.
- **Lip-sync:** Pip's lower beak opens on spoken syllables, driven by the ElevenLabs character alignment (a value from 0 to 1, as on the Pip sheet). The narrator is never seen, so she needs no lip-sync.
- **Adam and Eve:** built with the human rig rules (three-piece arms, pivots, hand poses, expressions). They appear only on Day 6 and briefly. Ep02 reuses them.

### Adam and Eve framing (user decided 2026-12-10: option a)

- Genesis 2:25 says they were not clothed. Keep them modest by framing, not by inventing clothes. **Shoulders up only.** In every frame, everything below the collarbone is hidden by leaves, flowers, animals or the frame edge, or they appear as warm silhouettes in the sunrise. Never full-body, never chest-up. No coverings or robes yet (God makes clothing in Genesis 3:21, in Ep02). This holds through every frame of every camera move, not just the key poses.
- Rig: head, neck and shoulders, plus arms and hands only for gestures raised in front of the covering foliage (for example a hand reaching to touch a flower or a bird near the face). There is no torso piece, so nothing can be exposed by a rig mistake.
- They are made "in God's image" and blessed. Show them looking around in wonder, then smiling at each other, in warm light. Keep it to a few seconds of screen time.
- Warm brown skin and dark hair, consistent with the cast rules.

### Story beats and draft lines

Timings are approximate. The final script is written in Task 1 and checked line by line against the WEB text. Narrator lines are a simple retelling; anything in quotation marks is WEB verbatim.

| # | Beat | Narration / dialogue (draft) | Visual |
|---|---|---|---|
| 0 | Cold open (~20 s) | PIP: "Psst! Hey! Have you ever wondered where *everything* came from? The sky, the trees… even *you*?" | A dark paper page. A tiny spotlight; Pip flutters in, scarf fluttering, and whispers to camera. |
| T | Title (~5 s) | (no VO; gentle sting) | Paper title card: "Pip's Bible Stories" with the episode title "In the Beginning". |
| 1 | Before (~25 s) | NARRATOR: "In the beginning, God created the heavens and the earth. The earth was empty, and dark… and very, very quiet." | A deep blue-black paper void, still waters. Pip, small, holds onto a lone paper star (the only light). Calm, not scary. |
| 2 | Day 1, light (~35 s) | "Then God said, 'Let there be light,' and there was light." God saw that the light was good, and separated day from night. PIP: "Whoa! God made light… before the sun?" NARRATOR: "That's right, Pip. Before the sun." | Warm light floods the page from one point. Paper rays fan out. Day/night split: a dark half and a golden half. A "Day 1" paper number drops in. |
| 3 | Day 2, sky (~30 s) | God made the sky to separate the waters above from the waters below. | Paper sky layers slide up; clouds pop in. Pip flies up for the first time. |
| 4 | Day 3, land and plants (~45 s) | God gathered the waters into seas, and dry land appeared. Then plants, grass, and trees with fruit, each with its own seeds. PIP: "Even the tiny seeds?" | Hills rise from the water as paper layers. Grass, flowers and trees pop up with spring scales. Pip lands on a branch. |
| 5 | Day 4, sun, moon and stars (~35 s) | God made the sun for the day, the moon for the night, and the stars too, to mark days and seasons and years. | The paper sun (petal rays) rises; the moon swaps in; stars twinkle on. Pip watches day and night cycle. |
| 6 | Day 5, fish and birds (~40 s) | God filled the seas with fish and sea creatures, and the sky with birds. PIP: "Birds! Like me!" | Paper fish swim through layered waves; whales; a flock of birds sweeps past and Pip joins them, delighted. |
| 7 | Day 6, animals (~40 s) | God made animals of every kind: big ones, small ones, ones that roar and ones that hop. | The Creation style-frame world: lion cub, lamb, rabbit, elephants, giraffes arrive layer by layer. |
| 8 | Day 6, people (~40 s) | Then God made people, a man and a woman, in His own image. God blessed them and gave them the whole good world to care for. "God saw everything that He had made, and, behold, it was very good." | Adam and Eve framed as above, in warm sunrise light. Animals gather. The phrase "very good" lands on a hold. |
| 9 | Day 7, rest (~30 s) | On the seventh day God's work was finished, so He rested, and blessed the seventh day and made it holy. | The full finished paper world, very still. Slow push-out. Pip curls up on a branch, eyes closing. |
| 10 | Big idea (~20 s) | NARRATOR: "God made everything, and it was very good. And that includes you." PIP (softly): "…Including me?" NARRATOR: "Including you, Pip." | Pip looks at the camera, then at itself, and smiles; a little heart. |
| 11 | Recap and memory verse (~30 s) | PIP: "Can you remember what God made on day one?" (pause) NARRATOR reads Genesis 1:1 (WEB): "In the beginning, God created the heavens and the earth." | Seven small paper cards for the days fan out. Then the memory verse on a paper card with "Genesis 1:1". |
| E | End card (~15 s) | PIP: "Next time: the very first garden!" | End card with Pip waving and the next-episode tease (Ep02, the Garden). |

The total is about 5.5 minutes. Don't pad and don't rush: if the cut runs short, add a reaction beat or a slower hold, not extra teaching.

**On-screen text:** big paper day numbers ("Day 1"…"Day 7"), the title card, the memory-verse card and the end card. No burned-in captions.

### Short

A vertical 1080×1920 Short, 45–60 s, cut from the episode: Pip's cold-open question, then a quick montage of Days 1–6, then "it was very good, including you", with the channel name. It reuses the episode's pieces, recomposed for vertical.

### Thumbnail

1280×720. Pip, big and amazed, beside the paper sun bursting light over the new world, with short legible text (for example "WHO MADE EVERYTHING?"). It must read at phone size.

### Deliverables

In `output/Pip's Bible Stories/Bible Stories/Season 1/Ep01 - In the Beginning/`:
- `In the Beginning.mp4`
- `Short.mp4`
- `Thumbnail.png`
- `Script.md`: final lines with beat IDs and the WEB references
- `YouTube copy.txt`: title, description (with the Bible reference and the memory verse), tags and the Made for Kids note

### Review checkpoints (user decided 2026-12-10)

Ep01 is the template, so the build stops for the user's approval exactly twice, then runs straight to delivery:
1. **Final script:** after Task 1 has checked every line against the WEB text. Show the full script with beat IDs and a list of any lines changed from the draft above.
2. **Adam and Eve design:** a design frame (Day 6 key shot plus a close-up) showing the framing rule in practice.

No other stops: the controller reviews puppet tests, stills and renders itself. From Ep02 on, the standing rule applies (build straight to delivery, the user reviews the finished video).

### Creator Dashboard (my call)

**Include it (user asked, 2026-12-10).** In `dashboard/creator.config.ts`, each niche already carries its own `channel` field. Add a `bible-stories` niche: name "Pip's Bible Stories", channel "Pip's Bible Stories", content folder `output/Pip's Bible Stories/Bible Stories`, project `pips-bible-stories/bible-stories`. The project gets an `episodes.manifest.json` in the same format as the sibling projects, with Ep01 in it. Check that the dashboard UI and tests handle a second channel name cleanly. If anything assumes a single channel, fix it minimally and keep the existing dashboard tests passing.

### New art to design (builder's call, in the locked style)

Fish, whales and sea creatures, the moon, and Adam and Eve don't exist in the style frames yet. Design them in the locked paper style.

## Left to the builder

- Exact animation choreography and camera moves per beat, within the calm-pacing rule.
- Final voice-setting tuning.
- Music choice (ElevenLabs music or another licensed source) within the mix rules.
- SFX choice within the mix rules.
- How the paper-piece export is implemented (Python pre-render through headless Chrome, Remotion `renderStill`, or similar), as long as it matches the style frames.
- Exactly how the Pip lip-sync maps alignment to beak openness.
- Wording of the final script lines, as long as they stay faithful to the WEB text and keep the beats.
