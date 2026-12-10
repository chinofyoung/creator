# Pip's Bible Stories, Ep02 "The Very First Garden": design

Date: 2026-12-10. Status: controller-approved. Standing rule from Ep02 on: build straight to delivery. The user reviews the finished video, and there are no mid-build gates.

## Scope and why

- **Passage.** Genesis 2:4–3:24 in the World English Bible. Ep01's approved spec put "the Garden of Eden, the serpent and the Fall" in Episode 2, and Ep01's end card promised "the very first garden!".
- **Length and format.** About 6 minutes at 16:9, plus 3 Shorts, a thumbnail, Short covers, `Script.md` and `YouTube copy.txt`.
- **Playlist.** Same as Ep01 (`in-the-beginning`), Season 1, number 2.
- **Big idea.** God made a good home and gave one good rule. Even when people choose wrong, God still comes looking for them and still takes care of them. That includes you.
- **Memory verse.** Genesis 3:9 (WEB, verbatim): "Yahweh God called to the man, and said to him, “Where are you?”"
- **Name of God.** The WEB says "Yahweh God" throughout Gen 2–3. Quoted lines keep "Yahweh God" verbatim. Narrator retellings say "God".

All rules in `pips-bible-stories/CONTENT-RULES.md` are binding.

## Anti-goals (a failure even if it technically works)

- **God shown as anything but light.** God walking in the garden (3:8) is shown as warm light moving through the trees and a soft breeze in the leaves. There is never a figure, footprints or a voice-source shape.
- **A scary serpent.** It is a soft, rounded paper snake: sly-looking, with half-lidded eyes, a smooth smile and no fangs. Nothing hisses at the camera and there are no sudden moves. The tone is "sneaky", not "frightening".
- **Any frightening part of the Fall.** Leave out the cherubim and the flaming sword (3:24); leaving a detail out is allowed, but changing one is not. Leave out pain in childbirth. Tell the consequences gently: work becomes hard, thorns grow, and one day people would die (a retelling of "to dust you shall return", said softly, without dwelling).
- **Modesty breaks.** Adam and Eve appear only through `ShouldersUpPerson` (shoulders up, zoom ≤1.6), in every frame. The text gives them coverings twice:
  - **Fig leaves (3:7).** Show a fig-leaf cluster in front of them; there is still no torso piece.
  - **Clothes from God (3:21).** Simple earthy tunics, seen at the neckline and shoulders. This is the first time any clothing appears, and it follows the text.
- **Graphic or gross detail.** No skins and no animals harmed: the narrator says "God made clothes for them".
- **Pip upstaging, speaking for God or joking about Scripture.** He reacts ("Uh-oh…"), asks, and worries for them, and is comforted.

## Beats (draft; Task 1 writes the final lines and checks them against the WEB)

| # | Beat | Content | Visual |
|---|---|---|---|
| 0 | Cold open | PIP: remember all the good things God made? Today, a very special garden. | Paper page; Pip flutters in among a few Ep01 plants. |
| T | Title | sting | Title plate, with "The Very First Garden" lettering. |
| 1 | Dust and breath (2:4–7) | Mist watered the ground. God formed the man from the dust and breathed the breath of life into him, and he became a living soul. | Mist rising over earth; warm light from above; Adam (shoulders up) "wakes" into the light, eyes opening. |
| 2 | The garden (2:8–14) | God planted a garden in Eden, eastward. Trees good to look at and good for food. The tree of life and the tree of the knowledge of good and evil in the middle. A river watered it. PIP delighted. | Lush layered garden; two special trees in the middle; a river splitting into four streams. |
| 3 | One rule (2:15–17) | God put the man in the garden to work it and keep it. Eat from every tree, except one. PIP: "Just one rule? That sounds easy!" | Adam among the trees; the one tree is highlighted softly (no God-light on the tree). |
| 4 | Naming the animals (2:18–20) | Quote 2:18 "It is not good for the man to be alone…" (WEB verbatim). Animals brought; the man named them all. PIP asks what Adam would name him. | Ep01 animals parade past Adam; Pip pops up hopefully. Gentle humour. |
| 5 | Eve (2:21–25) | Deep sleep; God made a woman and brought her to the man; he was so glad. | Adam's eyes closed in warm dusk light; light glows; Eve appears; they smile at each other. |
| 6 | The serpent (3:1–5) | The serpent was sneakier than any animal. Quote 3:1 question verbatim. It twisted God's words. PIP: "Hey, that's not what God said!" | Serpent coils down a branch of the one tree; Pip ruffles, worried. |
| 7 | The choice (3:6–7) | Eve saw the fruit, took it, ate, and gave some to Adam. Their eyes were opened; they felt ashamed and covered themselves with leaves. | Fruit moment shown only as a hand lifting fruit near the face (no bite close-up); light cools slightly; fig-leaf cluster in front. Quiet, not dramatic. |
| 8 | Where are you? (3:8–13) | Cool of the day; they hid among the trees. Quote 3:9 verbatim. Each blamed someone else. PIP: "Did God not know where they were?" NARRATOR: God knew. He wanted them to come to Him. | Warm light moving through the trees, leaves stirring; Adam and Eve peeking from behind big leaves. |
| 9 | Consequences and a promise (3:14–19) | The serpent would crawl in the dust. One day, a child of the woman would bruise the serpent's head (simple retelling of 3:15). Life would be hard now: thorns, tiring work, and one day people would return to the dust. | Serpent slinks away low; a tiny thorn sprig; softly lit promise moment. Gentle. |
| 10 | God still cares (3:20–24) | The man named his wife Eve. God made clothes for them. They had to leave the garden, so they could not eat from the tree of life. | Adam and Eve in simple tunics; they walk out toward a sunrise; the garden glows behind; no cherubim. |
| 11 | Big idea | NARRATOR: Even when we choose wrong, God still comes looking for us. PIP: "Even when I mess up?" NARRATOR: "Even then, Pip." | Pip close, then a little heart. |
| 12 | Recap and memory verse | PIP recap question; NARRATOR reads Genesis 3:9. | Verse card "Genesis 3:9". |
| E | End | PIP: "Next time: a really big boat!" (tease for Ep03, Noah). | End plate with Pip waving; tease lettering. |

The pipeline's beat conventions hold: `0` is the cold open, `T` the title, `E` the end, and the story beats sit between them.

## Shorts (1080×1920)

1. **S1 Teaser** (montage plan): a hook question like "What was the very first garden like?" over a montage of garden, animals, Eve and the serpent, ending on the brand card. Cover lettering: a short hook.
2. **S2 Pip Asks:** "Did God stop loving them?" The answer comes from 3:9 and 3:21: God came looking for them and made them clothes.
3. **S3 Memory Verse:** Genesis 3:9, read slowly, then a say-along.

## Deliverables

All go to `output/Pip's Bible Stories/Bible Stories/Season 1/Ep02 - The Very First Garden/`:
- `The Very First Garden.mp4`, rendered by the user from the dashboard
- `Short 1 - <title>.mp4`, `Short 2 - Pip Asks.mp4`, `Short 3 - Memory Verse.mp4`, rendered by the user
- Short 1–3 covers, `Thumbnail.png`, `Script.md` and `YouTube copy.txt`

Copy follows CONTENT-RULES (YouTube section).
