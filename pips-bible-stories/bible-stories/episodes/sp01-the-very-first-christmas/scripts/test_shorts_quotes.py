"""Checks shorts-lines.json (sp01 Shorts 2 and 3) against the World English Bible text (Luke 2:1-20).

Reuses test_quotes.py's normalisation and WEB loader. Run from this folder:
    python3 -m unittest test_shorts_quotes -v
"""
import json
import re
import unittest

from test_quotes import (EPISODE, FORBIDDEN, MEMORY_REF, MEMORY_VERSE, RECAP_BEAT, SPEAKERS, load_web_text,
                         normalize, words)

SHORTS_PATH = EPISODE / "shorts-lines.json"
EPISODE_LINES = EPISODE / "lines.json"
SHORTS = ["S2", "S3"]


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
                    self.assertNotIn("“", line["caption"])

    def test_text_faithful_words_left_out(self):
        for line in self.lines:
            with self.subTest(id=line["id"]):
                text = " ".join(words(line["caption"] + " " + line["tts"]))
                for bad in FORBIDDEN:
                    self.assertIsNone(re.search(r"\b" + re.escape(bad) + r"s?\b", text), bad)
                self.assertEqual(line["caption"].count("Lord"), (line.get("quote") or "").count("Lord"))

    def test_s2_pip_asks_and_narrator_answers_from_luke_2_10_11(self):
        s2 = self.by_short["S2"]
        self.assertEqual(s2[0]["speaker"], "pip")
        self.assertIn("why were the shepherds so happy", s2[0]["caption"].lower())
        quotes = " ".join(normalize(l["quote"] or "") for l in s2)
        self.assertIn(normalize("good news of great joy which will be to all the people"), quotes)   # 2:10
        self.assertIn("a Savior, who is Christ the Lord", quotes)                                   # 2:11
        refs = " ".join(l["ref"] or "" for l in s2)
        self.assertIn("2:10", refs)
        self.assertIn("2:11", refs)
        # every narrator line rests on 2:9-11 only
        for l in s2:
            if l["speaker"] == "narrator":
                self.assertRegex(l["ref"] or "", r"^Luke 2:(9|10|11)\b", l["id"])
        text = " ".join(l["caption"].lower() for l in s2 if l["speaker"] == "narrator")
        self.assertIn("good news", text)
        self.assertIn("savior", text)
        self.assertEqual(s2[-1]["speaker"], "pip", "Pip reacts last")
        for bad in ("maybe", "probably", "perhaps"):
            self.assertNotIn(bad, text)
        # the planner treats a line whose quote IS the memory verse as the verse read (it needs a 'Luke' word)
        for l in s2:
            self.assertNotEqual(l.get("quote"), MEMORY_VERSE, l["id"])

    def test_s3_memory_verse_read_twice_and_said_together(self):
        s3 = self.by_short["S3"]
        verse = [l for l in s3 if l["speaker"] == "narrator" and l.get("quote") == MEMORY_VERSE]
        self.assertGreaterEqual(len(verse), 2, "the verse is read at least twice")
        for l in verse:
            self.assertEqual(l["ref"], MEMORY_REF)
            self.assertIn("Luke 2:11", l["caption"])
            self.assertIn("Luke", l["tts"])
        pip = [l for l in s3 if l["speaker"] == "pip"]
        self.assertTrue(any(re.search(r"say it with me", l["caption"], re.I) for l in pip))
        i_pip = next(i for i, l in enumerate(s3) if re.search(r"say it with me", l["caption"], re.I))
        self.assertTrue(any(l in verse for l in s3[i_pip + 1:]))

    def test_s3_first_read_reuses_episode_vo(self):
        # identical tts -> gen_audio / build_timeline reuse the episode line's VO (no extra TTS call)
        ep_recap = [l for l in self.episode if l["beat"] == RECAP_BEAT and l.get("quote") == MEMORY_VERSE]
        self.assertEqual(len(ep_recap), 1)
        self.assertEqual(self.by_short["S3"][0]["tts"], ep_recap[0]["tts"])


if __name__ == "__main__":
    unittest.main()
