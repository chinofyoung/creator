# Ep01 text check against the World English Bible

Text: `text/web-genesis-1-2.txt`, from ebible.org **eng-web** ("World English Bible Classic"), https://ebible.org/eng-web/GEN01.htm and GEN02.htm, fetched 2026-12-10. This edition uses "God" (with "Yahweh" from 2:4 on, outside this episode) and **lowercase** pronouns for God ("he", "his"). Quotes keep that casing exactly. Non-quoted narrator lines use capitalized He/His (controller ruling).

Automated check: `scripts/test_quotes.py` proves every `quote` is a verbatim WEB substring (curly/straight quotes and whitespace normalized only) and appears in both caption and TTS text.

Story order check: every day's content matches Genesis 1:1–2:3 (Day 1 light; Day 2 expanse/sky; Day 3 seas, dry land, plants; Day 4 sun, moon, stars; Day 5 sea creatures and birds; Day 6 land animals, then people; Day 7 rest). No line moves anything to another day.

Pip lines (0.1, 0.2, 1.4, 2.4, 3.3, 4.4, 5.4, 6.4, 7.2, 9.4, 10.2, 11.1, E.1) are reactions and questions only. None quote God, speak for God, or alter the text.

| ID | Verse(s) | Line | Check |
|---|---|---|---|
| 1.1 | 1:1 | In the beginning, God created the heavens and the earth. | WEB verbatim quote. Nothing added. |
| 1.2 | 1:2 | The earth was formless and empty. It was dark… and very, very quiet. | Quotes 'The earth was formless and empty.' 'It was dark' retells 'Darkness was on the surface of the deep'. FLAG (storytelling): 'very, very quiet' is not in the text; it is the spec draft's mood line. It adds no event or claim about what God did. |
| 1.3 | 1:2 | And God’s Spirit was hovering over the surface of the waters. | WEB verbatim clause. Nothing added. VISUAL FLAG: the Spirit is shown only as light/glow over the waters; Pip must not be hovering over the waters on this line (Pip is never a symbol of the Spirit). |
| 2.1 | 1:3 | Then God said, “Let there be light,” and there was light. | WEB verbatim quote, with 'Then' added in front. |
| 2.2 | 1:4 | God saw the light, and saw that it was good. He divided the light from the darkness. | First sentence verbatim; 'He divided the light from the darkness' keeps WEB wording with He for God. |
| 2.3 | 1:5 | He called the light day, and the darkness night. There was evening and there was morning, the first day. | Naming retold plainly; evening/morning refrain verbatim. Nothing added or reordered. |
| 2.5 | 1:3, 1:14–16 | That’s right, Pip. Before the sun. | True to the order of the text: light on Day 1, sun on Day 4. No science commentary. |
| 3.1 | 1:6–7 | Next, God made a great wide space in the middle of the waters. It divided the waters below from the waters above. | Retells the expanse dividing the waters under it from the waters above it. 'expanse' simplified to 'great wide space'. No science commentary (does not explain what the waters above are). Waters 'below/above' order swapped from the draft to match v7 (under, then above). |
| 3.2 | 1:8 | God called that space sky. | WEB: 'God called the expanse sky'. 'expanse' -> 'that space'. |
| 3.4 | 1:8 | There was evening and there was morning, a second day. | WEB verbatim refrain. |
| 4.1 | 1:9 | Then God gathered the waters together into one place, and dry land appeared. | Simple retelling (CHECKPOINT 1: verbatim quote replaced for ages 4–8). WEB: God said, 'Let the waters under the sky be gathered together to one place, and let the dry land appear'; and it was so. The retelling states the result. Nothing added or reordered. |
| 4.2 | 1:10 | He called the dry land earth, and the waters He called seas. God saw that it was good. | Naming retold; 'God saw that it was good.' verbatim. |
| 4.3 | 1:11–12 | Then the earth grew grass, and plants, and trees full of fruit. Each one had its own seeds inside. | Retells grass, herbs yielding seed, fruit trees 'with their seeds in it'. 'herbs' -> 'plants'. Nothing added. |
| 4.5 | 1:12 | Even the tiny seeds, Pip. And God saw that it was good. | Answers Pip with the text's own point (seeds in them); 'God saw that it was good' verbatim from 1:12. |
| 4.6 | 1:13 | There was evening and there was morning, a third day. | WEB verbatim refrain. |
| 5.1 | 1:14–16 | Then God put lights in the sky. He made the sun to rule the day, and the moon to rule the night. | INTERPRETIVE (standard): WEB says 'the greater light to rule the day, and the lesser light to rule the night'; naming them sun and moon is the universal reading and matches the spec. 'rule' kept from the text. |
| 5.2 | 1:16 | He also made the stars. | WEB verbatim. |
| 5.3 | 1:14–18 | The lights give light on the earth, and they mark seasons, days, and years. God saw that it was good. | 'give light on the earth' (v15/17) and 'mark seasons, days, and years' (v14) kept close to WEB; 'God saw that it was good' verbatim (v18). Light-giving mentioned before marking seasons, a small order swap within the same speech; no new claim. |
| 5.5 | 1:19 | There was evening and there was morning, a fourth day. | WEB verbatim refrain. |
| 6.1 | 1:20 | Then God said that the waters should be full of living creatures, and that birds should fly across the sky. | Simple retelling in reported speech, no quote marks (CHECKPOINT 1: verbatim quote replaced for ages 4–8). WEB: 'Let the waters abound with living creatures, and let birds fly above the earth in the open expanse of the sky.' 'abound with' -> 'be full of'; 'fly above the earth in the open expanse of the sky' -> 'fly across the sky'. Nothing added. |
| 6.2 | 1:21 | So God filled the waters with living creatures. Little fish and big fish, and large sea creatures too. | Retells 'God created the large sea creatures and every living creature that moves, with which the waters swarmed'. 'Little fish and big fish' is a kid-level gloss of 'every living creature'; 'large sea creatures' is WEB wording. |
| 6.3 | 1:21 | And He made every winged bird, each one after its kind. | 'every winged bird after its kind', near verbatim. |
| 6.5 | 1:21 | Yes, Pip. Birds like you. God saw that it was good. | 'God saw that it was good.' verbatim; 'Birds like you' answers Pip and is true to the text (birds made on Day 5). |
| 6.6 | 1:22 | God blessed them, and told them to fill the seas, and to multiply on the earth. | Retells the blessing 'Be fruitful, and multiply, and fill the waters in the seas, and let birds multiply on the earth'. Comes after 'good' as in the text. |
| 6.7 | 1:23 | There was evening and there was morning, a fifth day. | WEB verbatim refrain. |
| 7.1 | 1:24–25 | Next, God made animals of every kind. Big ones and small ones, ones that roar and ones that hop, and little creeping things on the ground. | Retells livestock, creeping things and animals of the earth after their kind. FLAG (illustrative): 'ones that roar and ones that hop' are examples from the spec draft, not text words; they describe animals, add no event. |
| 7.3 | 1:25 | God saw that it was good. | WEB verbatim. |
| 8.1 | 1:26 | Then God said, “Let’s make man in our image, after our likeness.” | WEB verbatim quote (first sentence of God's speech). WEB has no closing quote mark here because the speech continues; the caption closes it. |
| 8.2 | 1:27 | So God made people, a man and a woman, in His own image. | Retells 'God created man in his own image... male and female he created them' as 'people, a man and a woman, in His own image'. Spec wording. |
| 8.3 | 1:28 | God blessed them, and gave them the whole good world to care for. | FLAG (interpretive, gentle): 'gave them the whole good world to care for' renders the blessing to fill the earth and 'have dominion'. It softens 'subdue/dominion' to stewardship language; it adds no event. Controller may prefer 'to rule over and care for'. |
| 8.4 | 1:29–30 | He gave them plants and fruit to eat, and green plants for all the animals and birds too. | Retells the gift of seed plants and fruit trees for food, and green herbs for animals and birds. Nothing added. |
| 8.5 | 1:31 | God saw everything that he had made, and, behold, it was very good. | WEB verbatim quote. Lowercase 'he' kept (spec draft had 'He'). |
| 8.6 | 1:31 | There was evening and there was morning, a sixth day. | WEB verbatim refrain. |
| 9.1 | 2:1 | Now the heavens and the earth, and everything in them, were finished. | 'all their vast array' -> 'everything in them'. |
| 9.2 | 2:2 | On the seventh day, God had finished all His work. So He rested from all His work which He had done. | Close to WEB: finished his work, rested from all his work which he had done. No reason for resting is added (nothing about being tired). |
| 9.3 | 2:3 | God blessed the seventh day, and made it holy. | WEB verbatim clause (the quote field omits the WEB comma that follows 'holy'; caption ends with a full stop). The 'because he rested in it' clause is left out, not changed. |
| 10.1 | 1:31 (application) | God made everything, and it was very good. And that includes you. | First sentence echoes 1:31. FLAG (application): 'And that includes you' is the episode's big idea from the spec; it applies 1:27/1:31 to the viewer rather than retelling a verse. |
| 10.3 | application | Including you, Pip. | Spec line. Applies the big idea to Pip (a creature God made on Day 5). Pip is not a symbol of God or the Spirit. |
| 11.2 | 1:3–2:3 | Light! On day two, the sky. Day three, land and plants. Day four, the sun, the moon and the stars. Day five, fish and birds. Day six, animals and people. And on day seven, God rested. | Recap of the seven days in text order: light, sky, land and plants, sun/moon/stars, fish and birds, animals and people, rest. ADDED vs. the draft (the draft left only a pause after Pip's question); matches the seven day cards. |
| 11.3 | 1:1 | Here is our memory verse. “In the beginning, God created the heavens and the earth.” Genesis 1:1. | WEB verbatim memory verse. TTS reads the reference as 'Genesis, chapter one, verse one'. |

## Flags summary

- 1.2 'very, very quiet': mood words, not in the text (from the spec draft).
- 1.3 God's Spirit hovering: verbatim; visual must show only light, never Pip, over the waters.
- 5.1 sun and moon for 'greater/lesser light': standard reading.
- 7.1 'roar' and 'hop': illustrative examples.
- 8.3 'to care for': gentle rendering of dominion.
- 10.1 / 10.3 'includes you': the episode's application, not a verse.
- 11.2 recap: added summary in text order.
