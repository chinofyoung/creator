"""Checks shorts-lines.json (Ep03 Shorts 2 and 3) against the World English Bible text.

Reuses test_quotes.py's normalisation and WEB loader. Run from this folder:
    python3 -m unittest test_shorts_quotes -v
"""
import json
import re
import unittest

from test_quotes import (EPISODE, FORBIDDEN_RE, MEMORY_REF, MEMORY_VERSE, SPEAKERS, load_web_text, normalize)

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

    def test_anti_goals_left_out(self):
        for line in self.lines:
            with self.subTest(id=line["id"]):
                self.assertIsNone(FORBIDDEN_RE.search(line["caption"] + " " + line["tts"]))
                self.assertEqual(line["caption"].count("Yahweh"), (line.get("quote") or "").count("Yahweh"))

    def test_s2_pip_asks_and_narrator_answers_from_gen_6(self):
        s2 = self.by_short["S2"]
        self.assertEqual(s2[0]["speaker"], "pip")
        self.assertIn("why did noah build a boat on dry land?", s2[0]["caption"].lower())
        refs = " ".join(l["ref"] or "" for l in s2)
        for r in ("6:14", "6:17", "6:22"):
            self.assertIn(r, refs)
        text = " ".join(l["caption"].lower() for l in s2 if l["speaker"] == "narrator")
        self.assertIn("flood of waters", text)
        self.assertIn("trusted god", text)
        self.assertIn("commanded him", text)
        self.assertEqual(s2[-1]["speaker"], "pip", "Pip reacts last")
        for bad in ("maybe", "probably", "perhaps", "laugh", "mock"):
            self.assertNotIn(bad, text)
        # the planner treats a line whose quote IS the memory verse as the verse read (it needs a 'Genesis' word)
        for l in s2:
            self.assertNotEqual(l.get("quote"), MEMORY_VERSE, l["id"])

    def test_s3_memory_verse_read_twice_and_said_together(self):
        s3 = self.by_short["S3"]
        verse = [l for l in s3 if l["speaker"] == "narrator" and l.get("quote") == MEMORY_VERSE]
        self.assertGreaterEqual(len(verse), 2, "the verse is read at least twice")
        for l in verse:
            self.assertEqual(l["ref"], MEMORY_REF)
            self.assertIn("Genesis 6:22", l["caption"])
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


if __name__ == "__main__":
    unittest.main()
