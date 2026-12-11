"""Checks shorts-lines.json (Ep04 Shorts 2 and 3) against the World English Bible text.

Reuses test_quotes.py's normalisation and WEB loader. Run from this folder:
    python3 -m unittest test_shorts_quotes -v
"""
import json
import re
import unittest

from test_quotes import (EPISODE, FORBIDDEN_PHRASES, FORBIDDEN_RE, MEMORY_CARD, MEMORY_REF, MEMORY_VERSE, SPEAKERS,
                         load_web_text, normalize)

SHORTS_PATH = EPISODE / "shorts-lines.json"
EPISODE_LINES = EPISODE / "lines.json"
SHORTS = ["S2", "S3"]
# The arc plan's question uses "storm" and "scared"; only Pip's question line may say them.
WORD_ALLOWED_ON = {"storm": {"S2.1"}, "scared": {"S2.1"}, "rainbow": set()}


def load():
    return json.loads(SHORTS_PATH.read_text(encoding="utf-8"))


class ShortsQuoteTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.web = load_web_text()
        cls.data = load()
        cls.lines = cls.data["lines"]
        cls.by_short = {s: [l for l in cls.lines if l["beat"] == s] for s in SHORTS}
        cls.episode = json.loads(EPISODE_LINES.read_text(encoding="utf-8"))["lines"]

    def test_schema_matches_episode_lines(self):
        keys = set(self.episode[0].keys())
        for line in self.lines:
            with self.subTest(id=line["id"]):
                self.assertEqual(set(line.keys()), keys)
        self.assertEqual(list(self.data["beats"].keys()), SHORTS)

    def test_every_quote_is_verbatim_web(self):
        quoted = [l for l in self.lines if l.get("quote")]
        self.assertTrue(quoted)
        for line in quoted:
            with self.subTest(id=line["id"]):
                self.assertIn(normalize(line["quote"]), self.web)
                self.assertTrue(line.get("ref"), "quoted line needs a ref")
                q = normalize(line["quote"])
                self.assertIn(q, normalize(line["caption"]))
                self.assertIn(q, normalize(line["tts"]))

    def test_ids_unique_ordered_and_numbered(self):
        ids = [l["id"] for l in self.lines]
        self.assertEqual(len(ids), len(set(ids)))
        for s in SHORTS:
            ns = []
            for line in self.by_short[s]:
                beat, _, n = line["id"].partition(".")
                self.assertEqual(beat, s, line["id"])
                ns.append(int(n))
            self.assertEqual(ns, list(range(1, len(ns) + 1)), s)
        self.assertEqual([l["beat"] for l in self.lines], sorted(l["beat"] for l in self.lines))

    def test_speakers_valid(self):
        for line in self.lines:
            with self.subTest(id=line["id"]):
                self.assertIn(line["speaker"], SPEAKERS)
                self.assertTrue(line["caption"].strip())
                self.assertTrue(line["tts"].strip())
                if line["speaker"] == "pip":
                    self.assertIsNone(line["quote"])

    def test_anti_goals_left_out(self):
        for line in self.lines:
            with self.subTest(id=line["id"]):
                text = line["caption"] + " " + line["tts"]
                m = FORBIDDEN_RE.search(text)
                self.assertIsNone(m, m and m[0])
                for phrase in FORBIDDEN_PHRASES:
                    self.assertNotIn(phrase, text.lower())
                self.assertEqual(line["caption"].count("Yahweh"), (line.get("quote") or "").count("Yahweh"))
                for word, ok in WORD_ALLOWED_ON.items():
                    if line["id"] not in ok:
                        self.assertIsNone(re.search(r"\b" + word + r"\b", text, re.I), word)

    def test_s2_pip_asks_and_narrator_answers_from_the_text(self):
        s2 = self.by_short["S2"]
        self.assertEqual(s2[0]["speaker"], "pip")
        self.assertIn("was noah scared in the big storm?", s2[0]["caption"].lower())
        refs = " ".join(l["ref"] or "" for l in s2)
        for r in ("7:16", "7:18", "8:1"):
            self.assertIn(r, refs)
        text = " ".join(l["caption"].lower() for l in s2 if l["speaker"] == "narrator")
        self.assertIn("doesn’t tell us how noah felt", text, "honest: the text is silent on Noah's feelings")
        self.assertIn("yahweh shut him in", text)
        self.assertIn("god remembered noah", text)
        self.assertEqual(s2[-1]["speaker"], "pip", "Pip reacts last")
        for bad in ("maybe", "probably", "perhaps", "must have been", "was not scared", "wasn’t scared"):
            self.assertNotIn(bad, text)
        # the planner treats a line whose quote IS the memory verse as the verse read (it needs a 'Genesis' word)
        for l in s2:
            self.assertNotEqual(l.get("quote"), MEMORY_VERSE, l["id"])
            self.assertNotIn(normalize(MEMORY_VERSE), normalize(l["caption"]), l["id"])

    def test_s3_memory_verse_read_twice_and_said_together(self):
        s3 = self.by_short["S3"]
        verse = [l for l in s3 if l["speaker"] == "narrator" and l.get("quote") == MEMORY_VERSE]
        self.assertGreaterEqual(len(verse), 2, "the verse is read at least twice")
        for l in verse:
            self.assertEqual(l["ref"], MEMORY_REF)
            self.assertIn(MEMORY_CARD, l["caption"])
            self.assertIn("Genesis", l["tts"])
        pip = [l for l in s3 if l["speaker"] == "pip"]
        self.assertTrue(any(re.search(r"say it with me", l["caption"], re.I) for l in pip))
        i_pip = next(i for i, l in enumerate(s3) if re.search(r"say it with me", l["caption"], re.I))
        self.assertTrue(any(l in verse for l in s3[i_pip + 1:]))

    def test_s3_first_read_reuses_episode_vo(self):
        # identical tts -> gen_audio / build_timeline reuse the episode line's VO (no extra TTS call)
        ep_recap = [l for l in self.episode if l["beat"] == "12" and l.get("quote") == MEMORY_VERSE]
        self.assertEqual(len(ep_recap), 1)
        self.assertEqual(self.by_short["S3"][0]["tts"], ep_recap[0]["tts"])

    def test_s3_pause_indices_point_at_the_planned_words(self):
        # episode.json audio.pauseBefore S3.3: before "all" (3), "that" (10) and "Genesis" (17), counted on tts words.
        cfg = json.loads((EPISODE / "episode.json").read_text(encoding="utf-8"))
        pauses = cfg["audio"]["pauseBefore"]["S3.3"]
        words = [re.sub(r"[^\w’']", "", w) for w in self.by_short["S3"][2]["tts"].split()]
        self.assertEqual({int(i): words[int(i)] for i in pauses}, {3: "all", 10: "that", 17: "Genesis"})


if __name__ == "__main__":
    unittest.main()
