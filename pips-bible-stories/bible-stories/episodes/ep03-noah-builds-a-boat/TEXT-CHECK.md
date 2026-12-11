# Ep03 text check against the World English Bible

Text: `text/web-genesis-6-7.txt`, Genesis 6:5–7:5 from ebible.org **eng-web** ("World English Bible Classic", the same edition as Ep01 and Ep02), https://ebible.org/eng-web/GEN06.htm and https://ebible.org/eng-web/GEN07.htm, fetched 2026-12-10 with curl and parsed by script (verse spans split on the page's verse markers; footnote popups and the page's chapter navigation stripped; text otherwise verbatim with curly quotes). No local copy of these chapters existed in the repo.

This edition says **"Yahweh"** in 6:5–8, 7:1 and 7:5, and **"God"** in 6:9–22. It calls the ark a **"ship"** throughout (6:14–19, 7:1), and its 6:15 footnote explains the cubit ("the length from the tip of the middle finger to the elbow on a man’s arm, or about 18 inches or 46 centimeters"). Pronouns for God are lowercase. Quotes keep all of that exactly. Non-quoted narrator lines say "God" and use capitalized He/His/Him (Ep01/Ep02 ruling).

Automated checks (`scripts/test_quotes.py`, `scripts/test_shorts_quotes.py`, 23 tests, all pass):
- every `quote` is a verbatim WEB substring (curly/straight quotes and whitespace normalized only) and appears in both caption and TTS text;
- the text file holds exactly 6:5–6:22 and 7:1–7:5;
- "Yahweh" is spoken only inside a verbatim quote;
- anti-goal words never appear, as whole words: violence/violent, destroy(ed), die(d), dead, death, drown(ed), kill(ed), mock(ed), laugh(ed), teased, scary, storm, thunder, lightning, nephilim, giants, punish(ed), evil;
- "ark" never appears inside a quote (the WEB text has no "ark"); it is introduced by the narrator in a line that also says "ship";
- no rain falls and no one goes into the ark in this episode (Ep04);
- Pip asks "why did Noah build a boat on dry land?" exactly once in the episode; Shem, Ham, Japheth, the wife and the sons' wives are all named;
- Pip never quotes Scripture; the episode ends on Pip's Ep04 tease "Next time: safe inside the ark!";
- the memory verse (Gen 6:22) is read once in the recap beat 12 (it is also heard in the story, 7.2), and twice in Short 3, whose first read reuses the episode's VO. Short 2 quotes only part of it.

Story order check: every beat follows Genesis 6:5–7:5 in order (people's wrong ways and God's sorrow, Noah's favor and family, God speaks, the ship's instructions and size, the family and the animals, "Thus Noah did", God's call to come into the ship with the seven pairs, the seven days, "Noah did everything"). Beat 8 (Pip's question) is a pause between 6:22 and 7:1, not a new event. Nothing is moved.

Left out on purpose (leaving out is allowed; nothing is changed):
- Gen 6:1–4 (God's sons, the Nephilim, 120 years) is outside the passage (arc plan).
- Gen 4 (Cain and Abel) is skipped; Gen 4–5 get one bridge line (1.1), as the arc plan allows.
- "every imagination of the thoughts of man’s heart was continually only evil" (6:5b) is told only as "kept choosing wrong ways".
- God's words "I will destroy man…" (6:7), "I will bring an end to all flesh… I will destroy them and the earth" (6:13), "to destroy all flesh… Everything that is on the earth will die" (6:17) and "I will destroy every living thing" (7:4b) are left out. The flood itself is stated simply (3.2, 8.2, S2.2). **Controller check:** this is the biggest omission; see Flags summary.
- "corrupt" (6:11–12) is folded into "choosing wrong ways… hurting one another" (1.3).
- "blameless among the people of his time" (6:9) is folded into "did what was right".
- "gopher wood" is quoted (4.1) but not explained (nobody knows exactly what wood it was).
- The width and height (fifty and thirty cubits, 6:15), "finish it to a cubit upward" (6:16) are left out; only the length is turned into a kid comparison.
- "covenant" (6:18) is told as "a plan to keep Noah and his family safe" (3.3) and, in Short 2, "promised" (S2.3).
- "clean / not clean" (7:2) is told as "some kinds of animals" and "the other animals" (9.2–9.3).
- "for I have seen your righteousness before me in this generation" (7:1b) and "forty days and forty nights" (7:4) are left out (the forty days belong to Ep04).

Pip lines (0.1, 0.2, 1.5, 2.3, 2.6, 4.2, 5.2, 5.4, 5.6, 6.4, 7.4, 8.1, 8.4, 9.4, 10.3, 11.3, 12.1, E.1) are reactions and questions only. None quote Scripture, speak for God or joke about the text. 5.4 ("My wing is only this long!") is humour about Pip's size, not about the verse. 7.4 ("Tap, tap, tap! Go, Noah, go!") cheers Noah's work. 9.4 ("fourteen of each kind") is correct arithmetic for "seven pairs" / "seven and seven". 8.4 ("He trusted God before he could even see it!") reacts to 8.3.

| ID | Verse(s) | Line | Check |
|---|---|---|---|
| 1.1 | Gen 4–5 (bridge) | After Adam and Eve left the garden, many years passed, and lots of families lived on the earth. | Arc plan's bridge, merging its two suggested lines. True to 4:1–5:32 (Adam's descendants over many generations) and 6:1 ("men began to multiply on the surface of the ground"). |
| 1.2 | 6:5 | Then Yahweh saw that the wickedness of man was great on the earth. | WEB verbatim from "Yahweh". |
| 1.3 | 6:5, 6:11–12 | That means people kept choosing wrong ways, and they were hurting one another. | FLAG (soft retelling, ruling): "continually only evil" → "kept choosing wrong ways"; "the earth was filled with violence" → "they were hurting one another". Truthful and gentle; no depiction. |
| 1.4 | 6:6 | God was sorry that He had made people. It made His heart sad. | Close to WEB "Yahweh was sorry that he had made man on the earth, and it grieved him in his heart"; "grieved" → "sad". Visual: light dims softly (God only as light). |
| 2.1 | 6:8 | But Noah found favor in Yahweh’s eyes. | WEB verbatim. |
| 2.2 | 6:9 | Noah did what was right. Noah walked with God. | "a righteous man, blameless among the people of his time" → "did what was right". "Noah walked with God." verbatim. |
| 2.4 | 6:9 (gloss) | It means Noah stayed close to God, Pip, and listened to Him. | FLAG (interpretive gloss): "walked with God" explained for kids. "listened to Him" is borne out by 6:22 / 7:5. |
| 2.5 | 6:10, 6:18 | Noah had a wife, and he became the father of three sons: Shem, Ham, and Japheth. | Quote verbatim from "the father". "Noah had a wife" comes from 6:18 ("your wife"). |
| 3.1 | 6:13 | One day, God spoke to Noah. | Retells "God said to Noah". "One day" is a storytelling frame. Visual: light only. |
| 3.2 | 6:13, 6:17 | God told Noah that He would bring a flood of waters on the earth. | Retells 6:17 "I, even I, will bring the flood of waters on this earth". The purpose ("to destroy all flesh") is left out (see Flags). |
| 3.3 | 6:18 | But God had a plan to keep Noah and his family safe. | FLAG (retelling): "But I will establish my covenant with you. You shall come into the ship, you, your sons, your wife…" → "a plan to keep … safe". "safe" follows from "to keep them alive" (6:19–20) and the ship itself. |
| 4.1 | 6:14 | God said, “Make a ship of gopher wood.” | WEB verbatim. |
| 4.3 | (word) | Yes, Pip! Today we call Noah’s big ship the ark. | FLAG (word choice): this WEB edition says "ship"; "ark" is the traditional English word for Noah's vessel and the arc's titles/teases use it ("Safe in the Ark", "safe inside the ark!"). The line says what we call it, not what the text says. |
| 4.4 | 6:14 | God also said, “You shall make rooms in the ship, and shall seal it inside and outside with pitch.” | WEB verbatim. "also said" because 4.1–4.4 are one speech with narrator lines between. |
| 4.5 | (word) | Pitch is thick and sticky. It keeps the water out. | Explains "pitch" (a tar-like sealant); "keeps the water out" is what sealing a ship "inside and outside" does. |
| 5.1 | 6:15 | God told Noah how big to make it. “The length of the ship shall be three hundred cubits.” | WEB verbatim; the WEB sentence continues after "cubits," so the caption closes the quote (as Ep02 4.1). |
| 5.3 | 6:15 footnote | A cubit is how long a grown-up’s arm is, from the elbow to the tip of the middle finger. | From the WEB edition's own footnote ("the length from the tip of the middle finger to the elbow on a man’s arm"); "a man’s arm" → "a grown-up’s arm". |
| 5.5 | 6:15 | Three hundred cubits is about as long as one and a half football fields! | FLAG (comparison, ruling): 300 × 18 in (WEB footnote) = 450 ft ≈ 137 m; an American football field is 100 yards (300 ft) between goal lines, so 1.5 fields. A soccer pitch (100–110 m) would make it about 1¼ pitches. "about" covers the cubit's uncertainty. |
| 5.7 | 6:16 | It would have a roof, a door in its side, and lower, second, and third levels inside. | Retells 6:16; "lower, second, and third levels" verbatim. "finish it to a cubit upward" left out. |
| 6.1 | 6:18 | God said Noah would go into the ship: “you, your sons, your wife, and your sons’ wives with you.” | Quote verbatim (6:18b). "would go into the ship" = "You shall come into the ship". |
| 6.2 | 6:19 | God told Noah to bring animals too: “two of every sort into the ship, to keep them alive with you.” | Quote verbatim from "two". "bring animals" = "Of every living thing of all flesh, you shall bring". |
| 6.3 | 6:19–20 | Birds, and livestock, and every creeping thing, two of every sort, male and female. | Lists from 6:20 ("birds… livestock… every creeping thing… two of every sort") and 6:19 ("male and female"). Not marked as a quote (reordered list). |
| 6.5 | 6:21 | Noah had to gather food, too, for his family and for all the animals. | Retells "Take with you some of all food that is eaten, and gather it to yourself; and it will be for food for you, and for them." |
| 7.1 | — | So what did Noah do? | Narrator's question, sets up 6:22. |
| 7.2 | 6:22 | Thus Noah did. He did all that God commanded him. | WEB verbatim (the memory verse, in the story). |
| 7.3 | 6:22 | Noah worked, and worked, and the ship grew bigger, and bigger. | FLAG (narrative expansion of 6:22): the text does not describe the building, only that Noah did it. Adds no event, people or reactions. Visual shows Noah building; no neighbours, no mocking (not in the text). The sons are not shown helping (not in the text); they appear again in beat 10. |
| 8.2 | 6:17 | Good question, Pip! There was no flood yet. But God had told Noah it was coming. | True to 6:17 and 7:4 (the rain begins later). |
| 8.3 | 6:22 (application) | Noah could not see the water. But he trusted God, and he obeyed. | FLAG (application): "trusted" is not a word in the passage; it is the arc plan's big idea, inferred from Noah obeying before any rain (6:22, 7:5). |
| 9.1 | 7:1 | Then Yahweh said to Noah, “Come with all of your household into the ship.” | WEB verbatim from "Yahweh"; the WEB sentence continues after "ship," so the caption closes the quote. |
| 9.2 | 7:2–3 | God told Noah to take seven pairs of some kinds of animals, and seven pairs of the birds. | Retells "seven pairs of every clean animal" (7:2) and "of the birds of the sky, seven and seven, male and female" (7:3). "clean" → "some kinds" (accurate, simpler). |
| 9.3 | 7:2 | Of the other animals, he would take one pair each: a male and a female. | Retells "Of the animals that are not clean, take two, the male and his female." |
| 9.5 | 7:4 | And God said that in seven days, the rain would begin. | Retells "In seven days, I will cause it to rain on the earth". "forty days and forty nights" and 7:4b left out (Ep04 / see Flags). No rain is shown. |
| 10.1 | 7:5 | Noah did everything that Yahweh commanded him. | WEB verbatim. |
| 10.2 | 7:5 | The ark was ready, and Noah’s family was ready. | FLAG (narrative): follows from 7:5 (he did everything commanded: built, gathered food, brought the household). Visual: the family of eight by the finished ark, animal pairs gathered nearby (6:20 "will come to you"); nobody goes in (7:7–9 is Ep04). |
| 11.1 | 6:22, 7:5 | Noah trusted God and obeyed, even when it seemed strange. | FLAG (big idea, arc plan). "seemed strange" is application: building a ship far from any flood. |
| 11.2 | application | You can trust God too, even when you don’t understand everything. | FLAG (application to the viewer). |
| 11.4 | application | Even then, Pip. | Same pattern as Ep02 11.4. Pip is a creature; not a symbol of God. |
| 12.2 | 6:14, 6:22, 7:5 | A really big boat, the ark! And Noah did everything God told him to do. | Recap of 6:14 and 7:5. |
| 12.3 | 6:22 | Here is our memory verse. Thus Noah did. He did all that God commanded him. Genesis 6:22. | WEB verbatim memory verse. TTS reads the reference as "Genesis, chapter six, verse twenty-two". |

## Shorts (shorts-lines.json)

| ID | Verse(s) | Line | Check |
|---|---|---|---|
| S2.1 | — | Hmm… why did Noah build a boat on dry land? There wasn’t any water! | Pip's question (arc plan). "dry land… no water" is Pip's view of the scene before the flood; true to the text (the rain begins after 7:4). |
| S2.2 | 6:17 | That’s a great question, Pip! God told Noah that He would bring a flood of waters on the earth. | Retells 6:17, as in 3.2. |
| S2.3 | 6:14, 6:18 | So God said, “Make a ship of gopher wood.” And God promised to keep Noah’s family safe inside. | Quote verbatim. FLAG: "promised" stands for "I will establish my covenant with you. You shall come into the ship, you, your sons, your wife…" (6:18); "safe" from "to keep them alive" (6:19–20). |
| S2.4 | 6:22 | Noah could not see any water yet. But he trusted God, and he did all that God commanded him. | "did all that God commanded him" verbatim. Deliberately not the whole memory verse, so the planner does not treat it as the verse read. "trusted" = application (as 8.3). |
| S2.5 | — | Noah trusted God… even when it seemed strange! | Pip repeats the big idea. |
| S3.1 | 6:22 | Here is our memory verse. Thus Noah did. He did all that God commanded him. Genesis 6:22. | Identical to 12.3 (VO reused). |
| S3.3 | 6:22 | Thus Noah did. He did all that God commanded him. Genesis 6:22. | WEB verbatim, read slowly. |

Short 1 has no lines of its own: it replays episode lines 0.1 and 11.2–11.4, checked above.

## Flags summary

- **Destruction left out** (6:7, 6:13, 6:17b, 7:4b): the episode says only that God would bring a flood of waters on the earth, and that God would keep Noah's family safe. It never says that people or animals would die. This is an omission, not a change, and it follows the spec ruling ("stated simply, not dwelt on"); Ep04's ruling ("the whole world was covered with water") continues it. If the controller wants the reason for the flood said, a gentle truthful option is after 3.2: "The flood would bring an end to all the wrong and the hurting." (still no "destroy"/"die").
- 1.3 "kept choosing wrong ways… hurting one another" for "only evil" / "filled with violence".
- 2.4 gloss of "walked with God".
- 3.3 / S2.3 "a plan… safe" / "promised" for the covenant of 6:18.
- 4.3 "ark" introduced as the word we use; the WEB text says "ship".
- 5.5 "one and a half football fields" (American 100-yard field; 450 ft from the WEB footnote's 18 in cubit).
- 7.3 building expansion of 6:22; no neighbours or mocking (not in the text).
- 8.3, 11.1, 11.2, S2.4 "trusted" / "seemed strange": arc plan big idea and application, not verse words.
- 10.2 "ready": narrative inference from 7:5.
- Quoted "Yahweh" lines (1.2, 2.1, 9.1, 10.1): Task 3 should listen that the TTS says "Yahweh" cleanly. "Japheth" (2.5, 2.6) and "cubits" (5.1, 5.2) are new words for the voices; check pronunciation (JAY-feth).
