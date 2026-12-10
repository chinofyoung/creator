# sp01 text check against the World English Bible

Text: `text/web-luke-2.txt`, Luke 2:1–20 from ebible.org **eng-web** ("World English Bible Classic", the same edition as Ep01 and Ep02), https://ebible.org/eng-web/LUK02.htm, fetched 2026-12-10. One footnote marker in range (2:11, "Christ" means "Anointed One") removed; text otherwise verbatim with curly quotes. Edition wording to note: 2:7 "bands of cloth" and "feeding trough" (not "manger"), 2:9 "terrified", 2:12 "strips of cloth", 2:13 "a multitude of the heavenly army" (not "host"), 2:14 "good will toward men". Quotes keep that wording exactly. Narrator retellings say "God", with capitalized He/His/Him for God; "the Lord" is heard only inside verbatim quotes (tested).

Automated checks (`scripts/test_quotes.py`, `scripts/test_shorts_quotes.py`, 22 tests, all pass):
- every `quote` is a verbatim WEB substring (curly/straight quotes and whitespace normalized only) and appears in both caption and TTS text;
- the text file holds exactly 2:1–2:20, with no footnote markers;
- "Lord" is spoken only inside a verbatim quote;
- the text-faithfulness words never appear: stable, wise men, magi, kings, star (incl. star of Bethlehem), donkey, halo, scary, monster;
- the cold open is Pip's "best present ever" hook; 2:10 "Don’t be afraid…", 2:11 and 2:14 are quoted verbatim by the narrator in beats 5 and 6;
- Pip never quotes Scripture (no quote, no ref, no curly quote marks); the special ends on E.1 "Merry Christmas! Next time: a really big boat!";
- the memory verse (Luke 2:11) is read once in the recap beat 11 (it is also heard in the story, 5.4), and twice in Short 3, whose first read reuses the episode's VO; `episode.json` `memoryVerse.text` equals it;
- Short 2 opens on Pip's question, answers from 2:10–11 only (refs and quotes), never quotes the whole memory verse, and ends on Pip.

Story order: beats follow Luke 2:1–20 in order (decree, journey, birth and feeding trough, shepherds, the angel and the glory, the heavenly army, the shepherds go, they tell, Mary ponders, the shepherds return praising). Nothing is moved.

Left out on purpose (leaving out is allowed; nothing is changed): Quirinius (2:2), "into Judea" and "Galilee" (2:4), "pledged to be married to him as wife" (2:5), "from them" (2:15), "glorifying" (2:20, "praising" kept). Not in Luke 2:1–20 and never said or claimed: a stable, an innkeeper, a donkey, wise men, a star of Bethlehem, singing (the WEB says the army was "praising God and saying").

Pip lines (0.1, 0.2, 1.1, 1.4, 2.5, 3.5, 4.3, 5.6, 6.3, 7.2, 7.4, 8.5, 9.2, 10.4, 11.1, 11.3, E.1) are reactions and questions only. None quote Scripture, speak for God or joke about the text. 1.1 recalls Ep02's promise as a fact told there (Ep02 9.2). 2.5 "Are we there yet?" is gentle humour about the trip, not about the text. 7.4 / 11.4 "manger" follows the narrator's explanation in 3.4.

| ID | Verse(s) | Line | Check |
|---|---|---|---|
| 1.2 | Gen 3:15 (link) | That’s right, Pip. Long ago, God promised that one day, a child of the woman would come, and make things right. | FLAG (spec link, interpretive): "a child of the woman" repeats Ep02 9.2's retelling of "her offspring" (Gen 3:15). "would come, and make things right" is the spec's gentle wording for the promise; reading Gen 3:15 as pointing to Jesus is the widely held Christian reading, not something Luke 2 states. Said lightly, no theology lesson. |
| 1.3 | Luke 2:4, 2:11 (link) | People waited a long, long time. And then, in a little town called Bethlehem, God kept His promise. | FLAG (link): "waited a long, long time" is true of the span from Genesis to Luke and adds no event. "God kept His promise" is the spec's big idea, the same link as 1.2. "little town" is a storytelling word for "David’s city, which is called Bethlehem". |
| 2.1 | 2:1–3 | In those days, the ruler Caesar Augustus gave an order. Everyone had to go to their own town, to be counted. | Retells "a decree went out from Caesar Augustus that all the world should be enrolled" and "everyone to his own city". "to be counted" = enrolled (census). |
| 2.2 | 2:4 | Joseph belonged to the family of King David. So he went from the town of Nazareth, to David’s city, which is called Bethlehem. | "to David’s city, which is called Bethlehem" verbatim. "belonged to the family of David" = "of the house and family of David". FLAG (minor): "King" David is from 1–2 Samuel, not Luke 2; plain fact. |
| 2.3 | 2:5 | Mary went with him. She was going to have a baby! | Retells "to enroll himself with Mary ... being pregnant". "pledged to be married" left out. |
| 2.4 | 2:4–5 | So they traveled a long way, all the way to Bethlehem. | Retells "went up from Galilee ... into Judea". Nazareth to Bethlehem is a long trip (fact). How they travelled is not said: no donkey, no walking claim. |
| 3.1 | 2:6 | While they were there, the day had come for her to give birth. | WEB verbatim. |
| 3.2 | 2:7 (1:31, 2:21) | She gave birth to her firstborn son. His name was Jesus. | First sentence verbatim. FLAG (name): the name Jesus is given in Luke 1:31 and 2:21, just outside 2:1–20. |
| 3.3 | 2:7 | She wrapped him in bands of cloth and laid him in a feeding trough, because there was no room for them in the inn. | WEB verbatim (no comma before "and" in the WEB). |
| 3.4 | 2:7 | A feeding trough is a manger, a box where the animals eat their food. | Kid explanation of the WEB word ("manger" is the common translation of the same word). Does not say "stable" or where the trough stood. |
| 3.5 | — | Aww… a tiny baby, right where the animals eat! | Pip reaction to 3.3/3.4. |
| 4.1 | 2:8 | Out in the fields nearby, there were shepherds, keeping watch by night over their flock. | "keeping watch by night over their flock" verbatim; "in the same country staying in the field" retold as "out in the fields nearby". |
| 4.2 | 2:8 | All night long, they took care of their sheep, and kept them safe. | FLAG (minor): kid gloss of "keeping watch by night"; "kept them safe" is what keeping watch means. |
| 5.1 | 2:9 | Then an angel of the Lord stood by them, and the glory of the Lord shone around them. | Quoted clause verbatim; "Behold," retold as "Then". Glory = golden light from above (God only as light). |
| 5.2 | 2:9 | The shepherds were so afraid! | Retells "they were terrified" gently; answered at once by 5.3. |
| 5.3 | 2:10 | But the angel said to them, “Don’t be afraid, for behold, I bring you good news of great joy which will be to all the people.” | WEB verbatim from "said". The WEB has no closing quote mark (the angel keeps speaking); the caption closes it, as Ep02 4.1. |
| 5.4 | 2:11 | “For there is born to you today, in David’s city, a Savior, who is Christ the Lord.” | WEB verbatim (the memory verse). The caption adds quote marks because it is the angel's speech continuing from 2:10. |
| 5.5 | 2:12 | “This is the sign to you: you will find a baby wrapped in strips of cloth, lying in a feeding trough.” | WEB verbatim. |
| 5.7 | 2:11 (Gen 3:15 link) | Someone who saves us, Pip. This baby was the One God had promised! | FLAG (gloss + link): "Someone who saves" is the plain meaning of "Savior". "the One God had promised" is the spec's gentle link back to 1.2 (see that flag). |
| 6.1 | 2:13 | Then, all at once, a great crowd of angels from heaven was with the angel, praising God and saying, | "Suddenly ... a multitude of the heavenly army" retold as "all at once ... a great crowd of angels from heaven" (2:15 calls them "the angels"). "praising God and saying," verbatim. Visual fade-in stays slow. |
| 6.2 | 2:14 | “Glory to God in the highest, on earth peace, good will toward men.” | WEB verbatim (the two poetry lines joined with a space). Read warmly, not sung. |
| 7.1 | 2:15 | When the angels went away into the sky, the shepherds said to one another, “Let’s go to Bethlehem, now, and see this thing that has happened, which the Lord has made known to us.” | Quoted part verbatim; "from them" dropped in the narrator's lead-in. |
| 7.3 | 2:16 (2:20) | They came with haste, and found Mary and Joseph, and the baby lying in the feeding trough, just as the angel had said. | Close to WEB "They came with haste and found both Mary and Joseph, and the baby was lying in the feeding trough"; "lying in the feeding trough" verbatim. "just as the angel had said" rests on 2:12 and 2:20 ("just as it was told them"). |
| 8.1 | 2:17 | Then the shepherds told everyone what the angel had said about this child. | Retells "they publicized widely the saying which was spoken to them about this child". |
| 8.2 | 2:18 | All who heard it wondered at what the shepherds told them. | "All who heard it wondered" verbatim; rest retold. |
| 8.3 | 2:19 | But Mary kept all these sayings, pondering them in her heart. | WEB verbatim. |
| 8.4 | 2:19 | She thought about them quietly, again and again. | Kid gloss of "pondering". |
| 8.5 | — | Like keeping a treasure, safe inside. | Pip's picture of "kept ... in her heart". |
| 9.1 | 2:20 | The shepherds returned, praising God for all the things that they had heard and seen, just as it was told them. | Close to WEB; "glorifying and" dropped. Quoted tail verbatim. |
| 10.1 | big idea | Long ago, God made a promise. And on that very first Christmas, God kept His promise. | FLAG (spec big idea; same link as 1.2/1.3). "Christmas" is the celebration's name, not a text word. |
| 10.2 | 2:11 | He sent the best gift ever: baby Jesus, the Savior. | FLAG (spec framing): "gift" is the spec's word; "Savior" is from 2:11. |
| 10.3 | 2:10 (application) | Good news of great joy, for all the people. For grown-ups and children, near and far. And that includes you. | Echoes 2:10 (quote null: sentence-case retelling). FLAG (application): "all the people" (2:10) is widened to everyone, the viewer included, as the spec's big idea asks (cf. 2:14 "on earth peace"). |
| 10.5 | application (Luke 12:6) | Yes, Pip. God never forgets even one little sparrow. | FLAG (spec "gentle yes"): the yes is framed as God's care for sparrows, Luke 12:6 ("Not one of them is forgotten by God"), not a claim that the Savior is for birds. |
| 11.2 | 2:8–16 | The shepherds! An angel told them the good news, and they hurried to Bethlehem. | Recap. |
| 11.4 | 2:12, 2:16 | In a manger! Wrapped in strips of cloth, just as the angel said. | Recap; "strips of cloth" from 2:12. |
| 11.5 | 2:11 | Here is our memory verse. “For there is born to you today, in David’s city, a Savior, who is Christ the Lord.” Luke 2:11. | WEB verbatim memory verse, outer quote marks as Ep01 11.3. TTS reads the reference as "Luke, chapter two, verse eleven". |

## Shorts (shorts-lines.json)

| ID | Verse(s) | Line | Check |
|---|---|---|---|
| S2.1 | — | Hmm… why were the shepherds so happy? | Pip's question (spec). Their joy is shown in 2:20. |
| S2.2 | 2:9–10 | That’s a great question, Pip! An angel came to them, and said to them, “Don’t be afraid, for behold, I bring you good news of great joy which will be to all the people.” | Quote verbatim from "said to them"; "came to them" retells "stood by them" (2:9). Caption closes the open WEB quote. |
| S2.3 | 2:11 | The good news was this: a baby was born that day, in David’s city, “a Savior, who is Christ the Lord.” | "a Savior, who is Christ the Lord." verbatim. Deliberately not the whole memory verse, so the planner does not treat it as the verse read. "that day" = "today". |
| S2.4 | 2:10–11 (link) | That’s why they were so happy! God had sent a Savior, just as He promised. | Answer from 2:10–11 ("good news of great joy" about the Savior). FLAG: "just as He promised" is the episode's gentle promise link (1.2). |
| S2.5 | — | Good news for everyone! No wonder they were so happy! | Pip restates the answer (not a quote). |
| S3.1 | 2:11 | Here is our memory verse. “For there is born to you today, in David’s city, a Savior, who is Christ the Lord.” Luke 2:11. | Identical to 11.5 (VO reused). |
| S3.3 | 2:11 | For there is born to you today, in David’s city, a Savior, who is Christ the Lord. Luke 2:11. | WEB verbatim, read slowly. |
| S3.4 | — | You did it! Great job! Merry Christmas! | Publishes Christmas morning. |

Short 1 has no lines of its own: it replays episode lines 0.1 and 10.3–10.5, checked above.

## Flags summary

- 1.2, 1.3, 5.7, 10.1, S2.4: the garden-promise link (Gen 3:15 read as pointing to Jesus). Widely held, kept light; Luke 2 itself does not mention Gen 3:15.
- 3.2: the name Jesus comes from Luke 1:31 / 2:21.
- 2.2: "King" David (from Samuel).
- 10.3: "all the people" widened to everyone, including the viewer (spec big idea).
- 10.5: the "gentle yes" to the sparrow rests on Luke 12:6 (God never forgets a sparrow), not on 2:1–20.
- 4.2, 8.4: kid glosses of "keeping watch" and "pondering".
