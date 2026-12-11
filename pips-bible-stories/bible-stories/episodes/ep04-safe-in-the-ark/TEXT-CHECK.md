# Ep04 text check against the World English Bible

Text: `text/web-genesis-7-8.txt`, Genesis 7:6–8:19 from ebible.org **eng-web** ("World English Bible Classic", the same edition as Ep01–Ep03), https://ebible.org/eng-web/GEN07.htm and https://ebible.org/eng-web/GEN08.htm, fetched 2026-12-11 with curl and parsed by script (verse spans split on the page's verse markers; the one footnote popup, at 7:20 "cubits", and the page navigation stripped; text otherwise verbatim with curly quotes). Cross-check: 7:1–7:5 from the same fetch are byte-identical to Ep03's `text/web-genesis-6-7.txt`, so the edition is the same.

This edition says **"God"** in 7:9, 7:16a, 8:1 and 8:15, and **"Yahweh"** once, in 7:16b ("then Yahweh shut him in"). It calls the ark a **"ship"** throughout. Pronouns for God are lowercase. Quotes keep all of that exactly. Non-quoted narrator lines say "God" and use capitalized He/His/Him (Ep01–Ep03 ruling).

Automated checks (`scripts/test_quotes.py`, `scripts/test_shorts_quotes.py`, 29 tests, all pass):
- every `quote` is a verbatim WEB substring (curly/straight quotes and whitespace normalized only) and appears in both caption and TTS text;
- the text file holds exactly 7:6–7:24 and 8:1–8:19;
- "Yahweh" is spoken only inside a verbatim quote (2.1, S2.3);
- anti-goal words never appear, as whole words: die(d/s/ing), dead, death, drown(ed/ing), destroy(ed), destruction, perish(ed), kill(ed), violence/violent, evil, wicked(ness), punish(ed), curse(d), sink/sank/sunk/sinking, swim(ming), corpse, bodies, thunder, lightning, crash(ing), burst, scary, terrible, nephilim, giants, altar, offering(s), sacrifice, burnt, smelled, aroma; nor the phrases "all flesh", "breath of life", "every man", "only Noah was left", "left behind", "in/into/under the water", "outside the ark", "wiped out";
- "storm" only on 5.1 and 11.1, "scared" only on 5.1 and 11.3, "rainbow" only on E.1 (Shorts: "storm"/"scared" only on S2.1);
- gentle rain only: no pour/roar/crack/boom/flash/huge or giant wave/tossed;
- "ark" never appears inside a quote (the WEB text has no "ark");
- the must-tell moments appear in the text's order: Yahweh shut him in, forty days and forty nights, the ship floated, the whole world was covered with water, one hundred fifty days, God remembered Noah, the wind, Ararat, the window, the raven, no place to rest her foot, the olive leaf, she didn't return, the ground was dry, "Go out of the ship", Noah went out;
- the dove is sent three times (8.3, 9.1, 9.5);
- nothing from 8:20 on (no ref to 8:20–22 or Gen 9); the story ends with everyone out of the ship;
- Pip asks "was Noah scared in the big storm?" exactly once in the episode (5.1), and the narrator answers that the Bible doesn't tell us how Noah felt; Pip never quotes Scripture; the episode ends on "Next time: a rainbow promise!";
- the memory verse (first clause of Gen 8:1) is heard once in the story (6.1) and once in the recap (12.3), matches `episode.json` `memoryVerse`, and is read twice in Short 3, whose first read reuses the episode's VO. Short 2 quotes only part of it.

Story order check: every beat follows Genesis 7:6–8:19 in order (going in, the door shut, the rain and the ship floating, the water over everything for 150 days, God remembered Noah, the wind and the waters going down, Ararat, the mountain tops, the window, the raven, the dove three times, the dry ground, God's word to go out, everyone out). The cosy interior (4.3–4.5) and Pip's question (beat 5) are pauses inside the 150 days (7:24), not new events. The text tells the going-in twice (7:7–9, then again on the same day the rain began, 7:13–16, ending with the door). The episode tells it once (1.3–1.6), then the door (7:16b), then the rain (7:10, 7:12): that is the events' own order (they went in and the door was shut on the day the rain began, 7:11–13), so beat 2 placing 7:16 before 7:10 is the text's chronology, not a change. Otherwise nothing is moved.

Left out on purpose (leaving out is allowed; nothing is changed):
- **7:21–23** ("All flesh died… every man… Every living thing was destroyed… Only Noah was left"): not told, per the arc plan and the spec. The episode says only "The whole world was covered with water, even the high mountains" (3.6) and leaves it there. No person or animal is ever shown in the water. **Controller check:** the biggest omission; see Flags summary.
- 7:11 (the date; "all the fountains of the great deep burst open, and the sky’s windows opened"): too dramatic for this age; 7:10 and 7:12 tell the rain simply.
- 7:13–15 repeat 7:7–9 (going in); told once.
- 7:17a, 7:18a, 7:19–20 ("The waters rose, and increased greatly… rose very high… fifteen cubits higher"): folded into the ship floating (3.4) and "covered with water, even the high mountains" (3.6). No rising-water drama.
- All the dates (7:11, 8:4, 8:5, 8:13, 8:14) and "At the end of forty days" (8:6): one sum is told instead, "more than a whole year" (10.7).
- "until the waters were dried up from the earth" (8:7, the raven) and "to him any more" (8:12).
- 8:14 ("the earth was dry" in the second month): covered by 8:13b (10.1).
- 8:17b ("that they may breed abundantly on the earth, and be fruitful, and multiply on the earth"): left out for length; it echoes Ep01's blessing and could be a line for Ep05 instead.
- 8:20–22 (the altar, offerings, God's words in his heart): Ep05.

Pip lines (0.1, 0.2, 1.2, 1.4, 1.6, 2.2, 2.4, 3.3, 3.5, 4.2, 4.5, 5.1, 6.2, 6.4, 7.3, 7.5, 8.6, 9.3, 9.6, 10.2, 10.6, 11.3, 12.1, E.1) are reactions and questions only. None quote Scripture, speak for God or joke about the text. 1.2 ("That’s a lot of birthdays!") is humour about the number, not the verse. 4.2 ("about five whole months") is correct arithmetic for 150 days. 6.4 ("Even little birds like me!") applies 8:1's care to a small creature (it is Pip's joy, not a doctrine claim). 9.3 ("trees are growing again") is the same inference the text makes (8:11b). FLAG 9.6 ("She found a dry place to live!"): Pip's inference from 8:12 "she didn’t return" (the waters were going and a dry place existed, 8:11–13), said so that the dove not returning is never sad.

| ID | Verse(s) | Line | Check |
|---|---|---|---|
| 1.1 | 7:6 | Noah was six hundred years old when the flood of waters came on the earth. | WEB verbatim (whole verse). |
| 1.3 | 7:7 | Noah went into the ship with his sons, his wife, and his sons’ wives. | WEB verbatim up to "wives"; the verse goes on "because of the floodwaters", so the caption closes it. Shem, Ham and Japheth are named by Pip (1.4) from 7:13. |
| 1.5 | 7:8-9, 7:14-15 | And the animals came too. They went by pairs to Noah into the ship, male and female, as God commanded Noah. | Quote verbatim from "went by pairs" (7:9). "And the animals came too" sums up 7:8 and 7:14–15 ("Clean animals, unclean animals, birds, and everything that creeps"). "clean / unclean" not explained (as Ep03). |
| 2.1 | 7:16 | Everyone was inside. Then Yahweh shut him in. | Quote verbatim "Yahweh shut him in" (7:16b; the WEB's "then" is kept as "Then" in the caption, outside the quote). "Everyone was inside" = 7:16a "Those who went in, went in…". The safety beat (spec). Visual: the door closes in warm light; no hand. |
| 2.3 | 7:16 | Yes, Pip. God closed the door, and Noah’s family and the animals were safe inside. | Retelling of 7:16 ("shut him in" → "closed the door"). FLAG (inference, light): "safe inside" follows from the door being shut by God and from 7:23b ("those who were with him in the ship" were kept), which is not quoted. |
| 3.1 | 7:10 | After the seven days, the floodwaters came on the earth. | WEB verbatim (7:10). |
| 3.2 | 7:12 | It rained on the earth forty days and forty nights. | WEB verbatim (7:12). 7:11 (the date; "all the fountains of the great deep burst open, and the sky’s windows opened") is left out: dramatic for this age, and the rain line says it simply. |
| 3.4 | 7:17-18 | The waters lifted up the ship, and the ship floated on the surface of the waters. | "The waters lifted up the ship" retells 7:17 ("The waters increased, and lifted up the ship"); the quote "the ship floated on the surface of the waters" is verbatim 7:18. "The flood was forty days on the earth" (7:17a) is covered by 3.2. |
| 3.6 | 7:19-20 | The whole world was covered with water, even the high mountains. | FLAG (ruling, arc plan wording): 7:19–20 ("All the high mountains that were under the whole sky were covered… the mountains were covered") told as "The whole world was covered with water, even the high mountains", and left there. The mountains are kept because 8:4–5 need them (the ark rests on them; their tops appear). "fifteen cubits higher" left out. |
| 4.1 | 7:24 | And the water stayed for a long, long time: one hundred fifty days. | Retelling of 7:24 "The waters flooded the earth one hundred fifty days." "stayed" for "flooded" (gentler; the meaning, that the water remained, is the same). |
| 4.3 | 7:16, 7:23 | But inside the ark, Noah’s family and all the animals were dry and safe. | FLAG (inference): "dry and safe" is not a phrase in the passage. It follows from the ship sealed "inside and outside with pitch" (6:14, Ep03), God shutting them in (7:16) and 7:23b (they alone were kept, in the ship). The cosy lamplit interior is a visual choice, not a text claim; the narration does not mention a lamp. |
| 4.4 | 6:21 | They had the food Noah had gathered, for his family and for all the animals. | Callback to 6:21 ("Take with you some of all food that is eaten… for food for you, and for them"), told in Ep03 6.5. Ref given as Gen 6:21, outside this episode's text file (no quote, so no test needed). |
| 5.2 | — | That’s a good question, Pip. The Bible doesn’t tell us how Noah felt. | True: Gen 7–8 never says how Noah felt. Answering Pip honestly instead of inventing a feeling (spec ruling). |
| 5.3 | — | But it does tell us something wonderful. | Narrator transition to 8:1. |
| 6.1 | 8:1 | God remembered Noah, all the animals, and all the livestock that were with him in the ship. | WEB verbatim: the first clause of 8:1, ending before "; and God made a wind". This is the memory verse, heard in the story first (as Ep03 7.2). |
| 6.3 | 8:1 | Yes! God had not forgotten them, not for one moment. He was caring for every one of them. | FLAG (interpretive gloss): "remembered" explained for kids as "had not forgotten them… was caring for every one of them". In 8:1 "remembered" is followed at once by God acting for them (the wind, the waters going down), so "caring for" is borne out by the next verses. "not for one moment" is emphasis for kids. |
| 7.1 | 8:1 | Then God made a wind to pass over the earth. | Quote verbatim "God made a wind to pass over the earth" (8:1b). |
| 7.2 | 8:2-3 | The rain stopped, and the water went down… and down… and down. | Retelling of 8:1c–3: "The waters subsided… the rain from the sky was restrained. The waters continually receded…" → "The rain stopped, and the water went down… and down… and down." "The deep’s fountains and the sky’s windows were also stopped" folded into "the rain stopped". |
| 7.4 | 8:4 | Then the ark came to rest on the mountains of Ararat. | Retelling of 8:4 "The ship rested… on Ararat’s mountains" (the date left out); "came to rest on the mountains of Ararat" is the same meaning. Task 3: listen that the TTS says "Ararat" as AIR-uh-rat. |
| 7.6 | 8:5 | Slowly, the tops of the mountains were visible. | Quote verbatim "the tops of the mountains were visible" (8:5). "Slowly" stands for "The waters receded continually until the tenth month". |
| 8.1 | 8:6 | Noah opened the window of the ship which he had made. | WEB verbatim to "made" (8:6; the sentence runs on into 8:7, so the caption closes it). "At the end of forty days" left out (one more number for this age). |
| 8.2 | 8:7 | First he sent out a raven. It went back and forth, back and forth. | RULING (raven kept, simply): "he sent out a raven" retold as "First he sent out a raven"; quote verbatim "It went back and forth" (8:7), with "back and forth" repeated for the rhythm. "until the waters were dried up from the earth" left out. One line, no Pip reaction, so the dove stays the focus. |
| 8.3 | 8:8 | Then Noah sent out a dove, to see if the water had gone down. | Retelling of 8:8 "He himself sent out a dove to see if the waters were abated from the surface of the ground"; "abated" → "had gone down". |
| 8.4 | 8:9 | But the dove found no place to rest her foot, and she came back. | Quote verbatim "the dove found no place to rest her foot" (8:9). "and she came back" = "she returned into the ship to him". "for the waters were on the surface of the whole earth" left out (already told). |
| 8.5 | 8:9 | He put out his hand, and took her, and brought her to him into the ship. | WEB verbatim (8:9b). |
| 9.1 | 8:10 | Noah waited seven more days, and he sent the dove out again. | Retelling of 8:10 "He waited yet another seven days; and again he sent the dove out of the ship." |
| 9.2 | 8:11 | The dove came back in the evening, and in her mouth was a freshly plucked olive leaf. | "The dove came back in the evening" retells "The dove came back to him at evening"; quote verbatim from "in her mouth" (8:11, "and, behold," dropped outside the quote). |
| 9.4 | 8:11 | Then Noah knew that the water was going away. | Retelling of 8:11b "So Noah knew that the waters were abated from the earth"; "abated" → "going away". |
| 9.5 | 8:12 | He waited another seven days, and sent out the dove again. This time, she didn’t return. | Retelling of 8:12 "He waited yet another seven days, and sent out the dove"; quote verbatim "she didn’t return" ("to him any more" left out). |
| 10.1 | 8:13 | Noah removed the covering of the ship, and looked. He saw that the surface of the ground was dry. | WEB verbatim (8:13b). The date (8:13a) and 8:14 ("the earth was dry" in the second month) are left out except as the "more than a whole year" of 10.7. |
| 10.3 | 8:15-16 | Then God spoke to Noah: “Go out of the ship, you, your wife, your sons, and your sons’ wives with you.” | "Then God spoke to Noah" retells 8:15 "God spoke to Noah, saying,". Quote verbatim 8:16 (whole verse). Visual: God only as light. |
| 10.4 | 8:18 | Noah went out, with his sons, his wife, and his sons’ wives with him. | WEB verbatim (8:18). |
| 10.5 | 8:17, 8:19 | And every animal, every creeping thing, and every bird went out of the ship, too. | Retelling of 8:19 ("Every animal, every creeping thing, and every bird, whatever moves on the earth, after their families, went out of the ship"), list shortened, so not marked as a quote. 8:17 ("Bring out with you every living thing… that they may breed abundantly… be fruitful, and multiply") is folded in: God's command to bring them out is implied by their going out. |
| 10.7 | 7:11, 8:14 | They had been inside the ark for more than a whole year. | FLAG (calculation): they went in "in the six hundredth year of Noah’s life, in the second month, on the seventeenth day" (7:11, 7:13) and the earth was dry "in the second month, on the twenty-seventh day" of the six hundred first year (8:13–14), and they went out after God spoke (8:15–18). That is a year and about ten days, so "more than a whole year" is accurate. |
| 11.1 | 7:16, 8:1 | God kept Noah’s family and the animals safe through the storm. | FLAG (big idea, arc plan wording): "safe… through the storm". "storm" is not a word in the passage (it says rain, flood, waters); it is the arc plan's own big-idea word, allowed only here and in Pip's question (tests). |
| 11.2 | 8:1 | God remembered Noah. And God remembers you, too. | FLAG (application to the viewer): "God remembered Noah" (8:1) applied: "And God remembers you, too." |
| 11.4 | — | Yes, Pip. Even then. God never forgets you. | Application. Varies Ep02/Ep03's "Even then, Pip." so it is not a straight repeat. |
| 12.2 | 8:1, 8:11 | The dove! And God remembered Noah the whole time. | Recap of 8:11 (the dove's leaf) and 8:1. |
| 12.3 | 8:1 | Here is our memory verse. God remembered Noah, all the animals, and all the livestock that were with him in the ship. Genesis 8:1. | WEB verbatim memory verse (first clause of 8:1; the WEB has ";" after "ship", the caption closes it with a period). TTS reads the reference as "Genesis, chapter eight, verse one". |

## Shorts (shorts-lines.json)

| ID | Verse(s) | Line | Check |
|---|---|---|---|
| S2.1 | — | Hmm… was Noah scared in the big storm? | Pip's question (arc plan). Identical to episode 5.1, so its VO is reused (gen_audio dry-run: S2.1 → 5.1). |
| S2.2 | — | That’s a great question, Pip! The Bible doesn’t tell us how Noah felt. | True: the passage never says how Noah felt (as 5.2). |
| S2.3 | 7:16 | But it tells us that when everyone was inside, Yahweh shut him in. | Quote verbatim "Yahweh shut him in" (7:16). "when everyone was inside" = 7:16a. |
| S2.4 | 7:18, 8:1 | Then the ship floated on the surface of the waters, and God remembered Noah and all the animals. | Quote verbatim "the ship floated on the surface of the waters" (7:18). "God remembered Noah and all the animals" retells part of 8:1, deliberately not the whole memory verse, so the planner does not treat it as the verse read. |
| S2.5 | — | God kept Noah’s family safe. And God takes care of you, too. | FLAG (application): "God kept Noah’s family safe" (big idea) and "God takes care of you, too" (application to the viewer). |
| S2.6 | — | God remembered Noah… and God remembers me! | Pip repeats the application. |
| S3.1 | 8:1 | Here is our memory verse. God remembered Noah, all the animals, and all the livestock that were with him in the ship. Genesis 8:1. | Identical to 12.3 (VO reused). |
| S3.3 | 8:1 | God remembered Noah, all the animals, and all the livestock that were with him in the ship. Genesis 8:1. | WEB verbatim, read slowly (speed 0.7). pauseBefore S3.3: before "all" (3), "that" (10) and "Genesis" (17); a test checks the indices against the tts words. Confirm against the alignment in Task 3. |

Short 1 has no lines of its own: it replays episode lines 0.1, 1.5, 2.1, 3.4, 9.2 and 11.1–11.2, checked above.

## Flags summary

- **7:21–23 not told** (every living thing died / was destroyed / only Noah was left). The episode says only "The whole world was covered with water, even the high mountains" (3.6). This is an omission, not a change, and follows the arc plan ("say the whole world was covered with water and leave it there") and the spec. Tests forbid every death/destruction word and the phrases of 7:21–23.
- 3.6 keeps "even the high mountains" (7:19) because 8:4–5 need the mountains.
- 2.3 / 4.3 "safe inside" / "dry and safe": inference from 7:16, 6:14 and 7:23b.
- 5.2 / S2.2 "The Bible doesn’t tell us how Noah felt": honest answer to Pip's question; the narrator never claims Noah was or wasn't scared.
- 6.3 gloss of "remembered" ("had not forgotten… caring for every one of them").
- 8.2 raven kept in one simple line (ruling; see spec).
- 9.6 Pip's "She found a dry place to live!" for "she didn’t return".
- 10.5 8:19 list shortened (retelling, not a quote); 8:17's "be fruitful, and multiply" left out.
- 10.7 "more than a whole year" from the dates (7:11 to 8:14).
- 11.1 "storm" (arc plan big idea), 11.2 / S2.5 application to the viewer, 11.4 "God never forgets you".
- TTS words for Task 3 to listen for: "Yahweh" (2.1, S2.3), "Ararat" (7.4, AIR-uh-rat), "Japheth" (1.4, JAY-feth), "livestock" in the memory verse (12.3, S3.3), and Pip's whispered "pitter, patter" (4.5).
