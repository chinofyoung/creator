# Ep02 text check against the World English Bible

Text: `text/web-genesis-2-3.txt`, Genesis 2:4–3:24 from ebible.org **eng-web** ("World English Bible Classic", the same edition as Ep01), https://ebible.org/eng-web/GEN02.htm and https://ebible.org/eng-web/GEN03.htm, fetched 2026-12-10. Footnote markers (†/‡/§ popups) removed; text otherwise verbatim with curly quotes. This edition says **"Yahweh God"** throughout Gen 2–3 (plain "God" only in the serpent/woman dialogue of 3:1–5 and in 3:11) and uses **lowercase** pronouns for God. Quotes keep that wording and casing exactly. Non-quoted narrator lines say "God" and use capitalized He/His/Him (spec; Ep01 ruling).

Automated checks (`scripts/test_quotes.py`, `scripts/test_shorts_quotes.py`, 20 tests, all pass):
- every `quote` is a verbatim WEB substring (curly/straight quotes and whitespace normalized only) and appears in both caption and TTS text;
- the text file holds exactly 2:4–2:25 and 3:1–3:24;
- "Yahweh" is spoken only inside a verbatim quote;
- the anti-goal details never appear (cherub, sword, flaming, childbirth, pain, skin, naked, bite, hiss, scary);
- Pip never quotes Scripture; the episode ends on Pip's Ep03 tease "Next time: a really big boat!";
- the memory verse (Gen 3:9) is read once in the recap beat 12 (it is also heard in the story, 8.3), and twice in Short 3, whose first read reuses the episode's VO.

Story order check: every beat follows Genesis 2:4–3:24 in order (mist and dust, the garden and its trees and river, the one rule, the animals named, the woman, the serpent, the choice, hiding and "Where are you?", the consequences, Eve's name and the clothes, leaving the garden). Nothing is moved.

Left out on purpose (leaving out is allowed; nothing is changed): the four rivers' names and lands (2:11–14), the rib (2:21–22: the spec's beat says only that God made a woman and brought her), "helper comparable to him" wording (2:18b), 2:24–25, the woman's added "you shall not touch it" (3:3), the man's "because I was naked" (3:10), God's question to the woman (3:13a) and the man's "the woman whom you gave" (3:12), the heel (3:15b), all of 3:16 (pain in childbirth; "rule over you"), "cursed" (3:14, 3:17), "animal skins" (3:21), 3:22's "live forever", and the cherubim and flaming sword (3:24).

Pip lines (0.1, 0.2, 1.4, 2.5, 3.4, 4.3, 5.4, 6.3, 7.3, 8.4, 9.5, 10.3, 10.5, 11.3, 12.1, E.1) are reactions and questions only. None quote Scripture, speak for God or joke about the text. 6.3 ("That’s not what God said!") points back to 2:16–17, which the episode has just told. 10.3 ("He still took care of them!") is Pip's reaction to 3:21, the big idea the narrator states in 11.1.

| ID | Verse(s) | Line | Check |
|---|---|---|---|
| 1.1 | 2:4–5 | Long ago, no plants had sprung up on the earth yet. There was no rain, and no one to work the ground. | Retells 2:5: no plant/herb had sprung up; Yahweh God had not caused it to rain; there was not a man to till the ground. "Long ago" stands for 2:4's "in the day that Yahweh God made the earth and the heavens". Nothing added. |
| 1.2 | 2:6 | But a mist went up from the earth, and watered the whole surface of the ground. | WEB verbatim from "but". |
| 1.3 | 2:7 | Then God formed a man from the dust of the ground. He breathed into him the breath of life, and man became a living soul. | "formed man from the dust of the ground" and "breathed ... the breath of life" kept; "into his nostrils" simplified to "into him"; "man became a living soul." verbatim (the quote). |
| 2.1 | 2:8 | Then God planted a garden in the east, in Eden, and He put the man there. | Retells "planted a garden eastward, in Eden, and there he put the man whom he had formed". |
| 2.2 | 2:9 | God made trees grow there that were pleasant to the sight, and good for food. | Close to WEB "made every tree to grow that is pleasant to the sight, and good for food"; the quoted phrase is verbatim. "Out of the ground" left out. |
| 2.3 | 2:9 (3:3) | In the middle were two special trees: the tree of life, and the tree of the knowledge of good and evil. | Both trees named verbatim. FLAG (standard reading): 2:9 places the tree of life "in the middle of the garden"; that the tree of knowledge is also in the middle comes from 3:3 ("the tree which is in the middle of the garden"). "special" is a storytelling word. |
| 2.4 | 2:10 | A river went out of Eden to water the garden, and it split into four rivers. | First clause verbatim; "was parted, and became the source of four rivers" retold as "split into four rivers". Names (2:11–14) left out. |
| 3.1 | 2:15 | God put the man in the garden to work in it, and to take care of it. | "to cultivate and keep it" retold for kids. |
| 3.2 | 2:16–17 | And God gave him one rule. He could eat from every tree, except one: the tree of the knowledge of good and evil. | Retells "You may freely eat of every tree of the garden; but you shall not eat of the tree of the knowledge of good and evil". "one rule" is the spec's framing of this one command. |
| 3.3 | 2:17 | If he ate from that tree, he would surely die. | Retells "in the day that you eat of it, you will surely die" in reported speech; "surely die" kept. Said gently. Needed because the serpent contradicts it in 3:4. |
| 4.1 | 2:18 | Then Yahweh God said, “It is not good for the man to be alone.” | WEB verbatim (first sentence of the speech; the spec's quote). The WEB has no closing quote mark there because the speech continues ("I will make him a helper comparable to him."); the caption closes it, as Ep01 8.1 did. |
| 4.2 | 2:19 | Then God brought the animals and the birds to the man, to see what he would call them. | Retells "formed every animal of the field, and every bird of the sky, and brought them to the man to see what he would call them". "formed ... out of the ground" left out (Ep01 already showed God making the animals). |
| 4.4 | 2:20 (2:19) | Birds too, Pip! The man gave names to all livestock, and to the birds of the sky, and to every animal of the field. | "Birds too, Pip!" answers Pip and is true to "the birds of the sky". The rest is WEB verbatim (semicolon dropped at the line end). |
| 4.5 | 2:20 | But none of them was just right to be his helper. | Retells "but for man there was not found a helper comparable to him"; "comparable" → "just right" (the WEB footnote gives "suitable for, or appropriate for"). |
| 5.1 | 2:21 | So God caused the man to fall into a deep sleep. | Quoted phrase verbatim. "So" links to 4.5 (the text's order: no helper found, then the deep sleep). |
| 5.2 | 2:22 | Then God made a woman, and brought her to the man. | Close to WEB "made a woman from the rib which he had taken from the man, and brought her to the man"; the rib is left out (spec beat). |
| 5.3 | 2:23 | The man was so glad! He said, “This is now bone of my bones, and flesh of my flesh.” | Quote verbatim (first sentence of his words). FLAG (spec wording): "so glad" is not a text word; it describes his delighted exclamation and adds no event. |
| 6.1 | 3:1 | Now, in the garden there was a serpent. The serpent was sneakier than any other animal God had made. | "more subtle than any animal of the field which Yahweh God had made" → "sneakier than any other animal God had made" (spec's "sneaky, not scary"). "in the garden" follows from 3:1–3 (it speaks with the woman about the garden's trees). |
| 6.2 | 3:1 | He said to the woman, “Has God really said, ‘You shall not eat of any tree of the garden’?” | WEB verbatim, including "God" (the WEB has plain "God" in the serpent's mouth). Read by the narrator calmly, no hiss. |
| 6.4 | 3:2–3 | The woman said they could eat from the trees, but not from the tree in the middle, or they would die. | Reported speech of 3:2–3. Her "You shall not touch it" is left out. |
| 6.5 | 3:4–5 | But the serpent said, “You won’t really die.” He said that if they ate it, they would be like God, knowing good and evil. | "You won’t really die" verbatim (WEB comma at the clause end dropped; caption closes the quote). 3:5 retold in reported speech, with "knowing good and evil" kept. "your eyes will be opened" left out here (it is told when it happens, 7.4). |
| 6.6 | 3:1–5 (2:16–17) | The serpent was twisting God’s words. | FLAG (narrator summary, spec wording "It twisted God's words"): true to the text. In 3:1 the serpent misstates 2:16 (God allowed every tree but one), and in 3:4 it flatly contradicts 2:17. It does not claim that everything the serpent said was false (3:7 and 3:22 show their eyes were opened and they knew good and evil). |
| 7.1 | 3:6 | The woman saw that the fruit was good for food, and a delight to the eyes. So she took some of its fruit, and ate. | Close to WEB ("the tree was good for food, and that it was a delight to the eyes"); "tree" → "fruit" for clarity, and "to be desired to make one wise" left out. "she took some of its fruit, and ate" verbatim. Visual: a hand lifting fruit, no bite. |
| 7.2 | 3:6 | Then she gave some to her husband with her, and he ate it, too. | WEB verbatim. |
| 7.4 | 3:7 | Their eyes were opened, and they felt ashamed. They sewed fig leaves together, and made coverings for themselves. | "Their eyes were opened" and the fig-leaf sentence verbatim. FLAG (spec wording): "they felt ashamed" stands in for "they both knew that they were naked" (left out for modesty). It contrasts with 2:25 ("they were not ashamed") and fits 3:10 ("I was afraid ... so I hid myself"); it adds no event. |
| 8.1 | 3:8 | Then, in the cool of the day, they heard God walking in the garden. | Retells "They heard Yahweh God’s voice walking in the garden in the cool of the day". "voice" left out (the WEB's "voice walking" is hard for kids). Visual: light moving through trees, no figure or footprints. |
| 8.2 | 3:8 | And they hid among the trees. | Retells "the man and his wife hid themselves from the presence of Yahweh God among the trees of the garden". |
| 8.3 | 3:9 | Yahweh God called to the man, and said to him, “Where are you?” | WEB verbatim (the memory verse). |
| 8.5 | 3:9 (application) | God knew, Pip. He wanted them to come to Him. | FLAG (spec line, interpretive): the text does not say God did not know; God's question invites the man to answer and come out (he does answer, 3:10). "God knew" is the standard reading; "He wanted them to come to Him" is the spec's application. |
| 8.6 | 3:10–13 | The man said he was afraid, so he hid. Then the man blamed the woman, and the woman blamed the serpent. | Retells 3:10 ("I was afraid ... so I hid myself") and the answers in 3:12–13 ("The woman ... she gave me fruit"; "The serpent deceived me"). "blamed" is a fair summary of each answer. God's questions (3:11, 3:13a) left out. |
| 9.1 | 3:14 | God told the serpent that from now on, it would go on its belly, in the dust. | Retells "You shall go on your belly and you shall eat dust all the days of your life". "cursed" left out. |
| 9.2 | 3:15 | And God made a promise. One day, a child of the woman would bruise the serpent’s head. | FLAG (retelling): the WEB says "her offspring. He will bruise your head". "a child of the woman" = "her offspring"; "bruise" kept from the WEB (controller ruling 2026-12-10); "a promise" is the traditional reading of 3:15. "you will bruise his heel" left out. |
| 9.3 | 3:17–19 | Now thorns and thistles would grow, and work would be hard. | Retells "It will yield thorns and thistles to you" and "with much labor ... by the sweat of your face". "the ground is cursed" left out. |
| 9.4 | 3:19 | And one day, people would return to the dust they were made from. | Soft retelling of "until you return to the ground, for you were taken out of it. For you are dust, and you shall return to dust." Spoken to Adam in the text; widened to "people" as the spec asks (Adam is the first man; 1.3 showed people made from dust). Said softly, not dwelt on. |
| 10.1 | 3:20 | The man called his wife Eve because she would be the mother of all the living. | WEB verbatim (no comma before "because" in the WEB). |
| 10.2 | 3:21 | Then God made clothes for Adam and for his wife, and clothed them. | Close to WEB "made garments of animal skins for Adam and for his wife, and clothed them": "garments" → "clothes", "of animal skins" left out (spec: no skins). First naming of Adam, as in the WEB. |
| 10.4 | 3:22–23 | But they could not stay. God sent them out of the garden, so they could not eat from the tree of life. | Retells 3:22 ("lest he ... take of the tree of life, and eat") and 3:23 ("Yahweh God sent him out from the garden of Eden"). The WEB says "him"/"the man"; "them" follows from 3:21 (both clothed) and the story's sense. "and live forever" and 3:24 (driven out, cherubim, sword) left out. |
| 11.1 | 3:9, 3:21 | Adam and Eve chose wrong. But God still came looking for them, and still took care of them. | FLAG (big idea, spec): summary drawn from 3:9 (God calls the man) and 3:21 (God clothes them). "came looking" is the spec's kid wording for God calling "Where are you?". |
| 11.2 | application | Even when we choose wrong, God still comes looking for us. And that includes you. | FLAG (application, spec big idea): applies 3:9 to the viewer; it does not retell a verse. |
| 11.4 | application | Even then, Pip. | Spec line. Pip is a creature; not a symbol of God. |
| 12.2 | 2:16–17, 3:9, 3:21 | Eat from every tree, except one! And even when they broke that rule, God came looking for them, and made them clothes. | Recap in text order: the rule, the call, the clothes. |
| 12.3 | 3:9 | Here is our memory verse. Yahweh God called to the man, and said to him, “Where are you?” Genesis 3:9. | WEB verbatim memory verse. No outer quote marks (the verse holds its own quotation, and the quote test compares quote marks after normalizing). TTS reads the reference as "Genesis, chapter three, verse nine". |

## Shorts (shorts-lines.json)

| ID | Verse(s) | Line | Check |
|---|---|---|---|
| S2.1 | — | Hmm… Adam and Eve broke God’s rule. Did God stop loving them? | Pip's question (spec). "broke God’s rule" = ate from the one tree (3:6, 3:11). |
| S2.2 | 3:9 | That’s a great question, Pip! When they hid, God called to the man, and said to him, “Where are you?” | "called to the man, and said to him, “Where are you?”" verbatim; "Yahweh" dropped in the narrator's framing, so the quote starts after it (as Ep01 2.1 did with "Then"). The quote is deliberately not the whole memory verse, so the planner does not treat it as the verse read. "When they hid" follows 3:8. |
| S2.3 | 3:9, 3:21, 3:23 | God came looking for them. And before they left the garden, God made clothes for them. | 3:9 and 3:21; 3:21 comes before 3:23, so "before they left" keeps the text's order. No skins. |
| S2.4 | 3:9, 3:21 (application) | No, Pip. God did not stop loving them. Even when they chose wrong, He still took care of them. | FLAG (application, spec): the answer is drawn from 3:9 and 3:21. The passage does not use the word "love"; the answer infers it from what God did, as the spec asks. No speculation beyond that. |
| S2.5 | — | God came looking for them… He still loved them! | Pip repeats the answer. |
| S3.1 | 3:9 | Here is our memory verse. Yahweh God called to the man, and said to him, “Where are you?” Genesis 3:9. | Identical to 12.3 (VO reused). |
| S3.3 | 3:9 | Yahweh God called to the man, and said to him, “Where are you?” Genesis 3:9. | WEB verbatim, read slowly. |

Short 1 has no lines of its own: it replays episode lines 0.1 and 11.2–11.4, checked above.

## Flags summary

- 2.3 both trees "in the middle": 2:9 plus 3:3.
- 5.3 "so glad", 7.4 "felt ashamed": spec mood words; no added events.
- 6.6 "twisting God’s words": narrator summary of 3:1 and 3:4 against 2:16–17.
- 8.5 "God knew ... He wanted them to come to Him": spec application of 3:9.
- 9.2 "a promise": traditional reading of 3:15; the WEB word "bruise" is kept.
- 9.4 "people" for "you" (Adam): spec's soft retelling of 3:19.
- 10.4 "them" for "him" (3:23).
- 11.1 / 11.2 / S2.4: the episode's big idea and application, not verses.
- Quoted "Yahweh God" lines (4.1, 8.3, 12.3, S3.1, S3.3): Task 3 should listen that the TTS says "Yahweh" cleanly.
