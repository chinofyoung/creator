"""Checks lines.json for Ep02 against the World English Bible text (Genesis 2:4-3:24).

Run from this folder:  python3 -m unittest test_quotes -v
"""
import json
import re
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
EPISODE = HERE.parent
PROJECT = EPISODE.parent.parent
LINES_PATH = EPISODE / "lines.json"
WEB_PATH = PROJECT / "text" / "web-genesis-2-3.txt"

BEAT_ORDER = ["0", "T", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "E"]
REQUIRED_BEATS = [b for b in BEAT_ORDER if b != "T"]
SPEAKERS = {"narrator", "pip"}
MEMORY_VERSE = "Yahweh God called to the man, and said to him, “Where are you?”"
MEMORY_REF = "Gen 3:9"
RECAP_BEAT = "12"

# Spec anti-goals: details the episode leaves out (Gen 3:16, 3:21 skins, 3:24 cherubim and sword, 2:25 / 3:7 nakedness).
FORBIDDEN = ("cherub", "sword", "childbirth", "pain", "skin", "naked", "flaming", "bite", "scary", "hiss")


def normalize(text):
    """Normalize curly/straight quotes and whitespace only."""
    text = (text.replace("“", '"').replace("”", '"')
                .replace("‘", "'").replace("’", "'"))
    return re.sub(r"\s+", " ", text).strip()


def load_web_text():
    verses = []
    for raw in WEB_PATH.read_text(encoding="utf-8").splitlines():
        if not raw.strip() or raw.startswith("#"):
            continue
        ref, _, body = raw.partition(" ")
        verses.append(body)
    return normalize(" ".join(verses))


def load_lines():
    return json.loads(LINES_PATH.read_text(encoding="utf-8"))


class QuoteTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.web = load_web_text()
        cls.data = load_lines()
        cls.lines = cls.data["lines"]

    def test_web_text_covers_gen_2_4_to_3_24(self):
        refs = [l.partition(" ")[0] for l in WEB_PATH.read_text(encoding="utf-8").splitlines()
                if l.strip() and not l.startswith("#")]
        want = [f"2:{v}" for v in range(4, 26)] + [f"3:{v}" for v in range(1, 25)]
        self.assertEqual(refs, want)
        self.assertIn(normalize(MEMORY_VERSE), self.web)

    def test_every_quote_is_verbatim_web(self):
        quoted = [l for l in self.lines if l.get("quote")]
        self.assertTrue(quoted, "expected at least one quoted line")
        for line in quoted:
            with self.subTest(id=line["id"]):
                self.assertIn(normalize(line["quote"]), self.web)
                self.assertTrue(line.get("ref"), "quoted line needs a ref")

    def test_quote_appears_in_caption_and_tts(self):
        for line in self.lines:
            if not line.get("quote"):
                continue
            with self.subTest(id=line["id"]):
                q = normalize(line["quote"])
                self.assertIn(q, normalize(line["caption"]))
                self.assertIn(q, normalize(line["tts"]))

    def test_yahweh_only_inside_quotes(self):
        # Narrator retellings say "God"; "Yahweh God" is spoken only where the WEB is quoted verbatim.
        for line in self.lines:
            with self.subTest(id=line["id"]):
                for field in ("caption", "tts"):
                    n = line[field].count("Yahweh")
                    self.assertEqual(n, (line.get("quote") or "").count("Yahweh"), field)

    def test_ids_unique_and_ordered(self):
        ids = [l["id"] for l in self.lines]
        self.assertEqual(len(ids), len(set(ids)), "duplicate ids")
        keys = []
        for line in self.lines:
            beat, _, n = line["id"].partition(".")
            self.assertEqual(beat, line["beat"], line["id"])
            self.assertIn(beat, BEAT_ORDER, line["id"])
            keys.append((BEAT_ORDER.index(beat), int(n)))
        self.assertEqual(keys, sorted(keys), "lines out of order")
        by_beat = {}
        for b, n in keys:
            by_beat.setdefault(b, []).append(n)
        for b, ns in by_beat.items():
            self.assertEqual(ns, list(range(1, len(ns) + 1)), BEAT_ORDER[b])

    def test_schema_matches_ep01(self):
        keys = {"id", "beat", "speaker", "caption", "tts", "quote", "ref", "note"}
        for line in self.lines:
            with self.subTest(id=line["id"]):
                self.assertEqual(set(line), keys)

    def test_speakers_valid(self):
        for line in self.lines:
            with self.subTest(id=line["id"]):
                self.assertIn(line["speaker"], SPEAKERS)
                self.assertTrue(line["caption"].strip())
                self.assertTrue(line["tts"].strip())

    def test_every_beat_has_a_line_except_title(self):
        self.assertEqual(list(self.data["beats"].keys()), BEAT_ORDER)
        beats_with_lines = {l["beat"] for l in self.lines}
        for beat in REQUIRED_BEATS:
            with self.subTest(beat=beat):
                self.assertIn(beat, beats_with_lines)
        self.assertNotIn("T", beats_with_lines, "title beat has no VO")

    def test_memory_verse(self):
        hits = [l for l in self.lines
                if l["beat"] == RECAP_BEAT and l["speaker"] == "narrator"
                and l.get("quote") == MEMORY_VERSE]
        self.assertEqual(len(hits), 1)
        self.assertEqual(hits[0]["ref"], MEMORY_REF)
        self.assertIn("Genesis 3:9", hits[0]["caption"])
        self.assertIn("Genesis", hits[0]["tts"])

    def test_anti_goals_left_out(self):
        for line in self.lines:
            with self.subTest(id=line["id"]):
                text = (line["caption"] + " " + line["tts"]).lower()
                for bad in FORBIDDEN:
                    self.assertNotIn(bad, text)

    def test_pip_never_quotes_scripture(self):
        for line in self.lines:
            if line["speaker"] == "pip":
                with self.subTest(id=line["id"]):
                    self.assertIsNone(line["quote"])
                    self.assertNotIn("“", line["caption"])

    def test_ends_with_next_episode_tease(self):
        last = self.lines[-1]
        self.assertEqual((last["beat"], last["speaker"]), ("E", "pip"))
        self.assertIn("Next time: a really big boat!", last["caption"])


if __name__ == "__main__":
    unittest.main()
