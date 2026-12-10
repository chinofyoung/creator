# Pip's Bible Stories, Christmas special "The Very First Christmas": design

Date: 2026-12-10. The user asked for a Christmas special on 2026-12-10. It follows the standing rule: build straight to delivery, and the user reviews the finished video.

## Scope

- **Passage:** Luke 2:1–20, World English Bible. This is Luke's account only, so there are **no wise men and no star of Bethlehem**; those are in Matthew 2.
- **Length:** about 5–6 minutes at 16:9, plus 3 Shorts, a thumbnail, Short covers, `Script.md` and `YouTube copy.txt`.
- **Id:** `sp01` (special 1).
  - Folder: `P/episodes/sp01-the-very-first-christmas/`
  - Public assets: `public/sp01`
  - Compositions: `Sp01`, `Sp01Short`, `Sp01Short2`, `Sp01Short3`
  - Code: `src/sp01/`, `src/Sp01Compositions.tsx`, `D/pieces/episodes/sp01.py`
  - The pipeline currently assumes `epNN` in a few places, such as the regex in `render_beat_stills.mjs`. Make those accept `spNN` too, without changing anything for Ep01 or Ep02.
- **Manifest:** season 0 (specials), number 1. It sits outside the `in-the-beginning` playlist. A Christmas or specials playlist is decided in the delivery task.
- **Release:** Sat 2026-12-19 9 PM PHT. Shorts follow on Mon 12-21, Wed 12-23 and Fri 12-25 (the memory verse on Christmas Day). Noah (Ep03) moves to Sat 12-26.
- **Big idea:** God kept His promise and sent the best gift ever, baby Jesus, the Savior, for everyone, including you.
- **Link back to Ep02:** Pip remembers the garden promise ("one day, a child of the woman…"). The narrator says this is the One God promised. This is said gently. It is not a theology lesson.
- **Memory verse:** Luke 2:11. It must be fetched and quoted verbatim from the WEB.

## Picture rules for this special

CONTENT-RULES.md binds every rule below as well.

- **God is shown only as light.** "The glory of the Lord shone around them" is a warm golden light flooding the hillside from above.
- **Angels:**
  - They are tall, soft, glowing paper shapes: pale gold and cream layers, gentle wing outlines, no face and no hands. They read as "angel" to a child, but they are clearly not a person and clearly not God.
  - The heavenly host is many small glowing shapes across the night sky.
  - Nothing sudden or loud. The shepherds' fear (2:9) is a startle followed at once by "Don't be afraid" (verbatim WEB).
- **People are clothed** (after Genesis 3:21), so full figures are allowed. Use the Noah-sheet human construction rules: three-piece arms, pivots and hand poses.
  - Mary, Joseph, about three shepherds of different ages (including a boy shepherd), plus sheep.
  - Ancient Near East look: warm olive and brown skin, dark hair, earthy dyed robes, head coverings for Mary and the shepherds.
  - Modest and gentle.
- **Baby Jesus:**
  - Wrapped in strips of cloth, lying in a manger, face visible and sleeping or peaceful.
  - **No halos on anyone.** That is the channel's style, and the same rule protects Pip.
  - Don't make Jesus glow like the God-light. He is a real baby; warm lamplight on the scene is fine.
- **Setting:**
  - Bethlehem at night, with ordinary night-sky stars.
  - "No room in the inn" (2:7), shown as a full, busy little town.
  - The manger scene with animals nearby, so the Ep01 sheep, donkey and cow pieces can be reused. The text doesn't say "stable", so narration says "where the animals were fed", or just "a manger".
- **Pip** is never centred in the angel glow or the glory light. He sits beside it, as the halo rule requires.

## Beats (draft; the script task writes the final lines against the WEB)

| # | Beat | Content |
|---|---|---|
| 0 | Cold open | PIP: "Psst! Do you know the best present ever given?" |
| T | Title | "The Very First Christmas" |
| 1 | The promise | PIP remembers the garden promise; the narrator says long ago God promised to send someone to make things right. |
| 2 | The journey (2:1–5) | Caesar's decree, the census; Joseph and Mary travel from Nazareth to Bethlehem, the city of David. Mary was expecting a baby. |
| 3 | No room (2:6–7) | The time came; Mary gave birth to her firstborn son, wrapped him in strips of cloth and laid him in a feeding trough (manger), because there was no room in the inn. |
| 4 | The shepherds (2:8) | Shepherds in the field keeping watch over their flock by night. |
| 5 | The angel (2:9–12) | An angel; the glory of the Lord shone around them; they were afraid. Quote "Don't be afraid…" and the 2:11 verse verbatim; the sign of the baby in a manger. |
| 6 | The heavenly host (2:13–14) | Many angels praising God: quote 2:14 verbatim. Pip in awe, at the side of the glow. |
| 7 | Hurry to Bethlehem (2:15–16) | The shepherds go quickly and find Mary, Joseph and the baby lying in the manger. |
| 8 | They told everyone (2:17–19) | They spread the word; all wondered; Mary kept these things in her heart. |
| 9 | Praising God (2:20) | The shepherds return, praising God for all they had heard and seen. |
| 10 | Big idea | God kept His promise and sent the best gift ever: Jesus, the Savior, for everyone, including you. PIP: "Even for a little sparrow?" NARRATOR: gentle yes. |
| 11 | Recap and memory verse | Luke 2:11. |
| E | End | PIP: "Merry Christmas! Next time: a really big boat!" (so viewers carry on into Ep03 Noah). |

## Shorts (1080×1920)

1. **S1 Teaser:** a montage of the night sky, the angels, the shepherds hurrying and the manger, ending on the brand card.
2. **S2 Pip Asks:** "Why were the shepherds so happy?" Answered from 2:10–11, "good news of great joy… a Savior".
3. **S3 Memory Verse:** Luke 2:11, published on Christmas morning.

## Deliverables

All go to `output/Pip's Bible Stories/Bible Stories/Specials/The Very First Christmas/`:
- the special, rendered by the user
- 3 Shorts
- 3 covers
- `Thumbnail.png`, `Script.md` and `YouTube copy.txt`

The delivery task confirms the folder pattern against the dashboard config.
