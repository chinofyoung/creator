"""Checks lines.json for the Christmas special sp01 against the World English Bible text (Luke 2:1-20).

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
CONFIG_PATH = EPISODE / "episode.json"
WEB_PATH = PROJECT / "text" / "web-luke-2.txt"

BEAT_ORDER = ["0", "T", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "E"]
REQUIRED_BEATS = [b for b in BEAT_ORDER if b != "T"]
SPEAKERS = {"narrator", "pip"}
MEMORY_VERSE = "For there is born to you today, in David’s city, a Savior, who is Christ the Lord."
MEMORY_REF = "Luke 2:11"
RECAP_BEAT = "11"

# Text-faithfulness: Luke 2:1-20 has no stable, no wise men / magi, no star of Bethlehem (Matthew 2), no donkey;
# the channel draws no halos; nothing scary.
FORBIDDEN = ("stable", "wise men", "wise man", "magi", "kings", "star of bethlehem", "star", "donkey", "halo",
             "scary", "monster")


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


def words(text):
    return re.findall(r"[a-z’']+", text.lower())


class QuoteTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.web = load_web_text()
        cls.data = load_lines()
        cls.lines = cls.data["lines"]

    def test_web_text_covers_luke_2_1_to_2_20(self):
        refs = [l.partition(" ")[0] for l in WEB_PATH.read_text(encoding="utf-8").splitlines()
                if l.strip() and not l.startswith("#")]
        self.assertEqual(refs, [f"2:{v}" for v in range(1, 21)])
        self.assertIn(normalize(MEMORY_VERSE), self.web)
        self.assertNotRegex(WEB_PATH.read_text(encoding="utf-8"), "[†‡§]", "footnote markers stripped")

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

    def test_lord_only_inside_quotes(self):
        # Narrator retellings say "God"; "the Lord" is spoken only where the WEB is quoted verbatim.
        for line in self.lines:
            with self.subTest(id=line["id"]):
                for field in ("caption", "tts"):
                    self.assertEqual(line[field].count("Lord"), (line.get("quote") or "").count("Lord"), field)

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

    def test_cold_open_hook(self):
        first = self.lines[0]
        self.assertEqual((first["id"], first["speaker"]), ("0.1", "pip"))
        self.assertIn("best present ever", first["caption"])

    def test_key_quotes_present(self):
        # 2:10-11 "Don't be afraid ...", the verse 2:11, 2:14 the angels' praise: verbatim, narrator, in story order
        want = {
            "5": "Don’t be afraid, for behold, I bring you good news of great joy which will be to all the people.",
            "6": "Glory to God in the highest, on earth peace, good will toward men.",
        }
        for beat, q in want.items():
            with self.subTest(beat=beat):
                self.assertTrue(any(normalize(q) in normalize(l["quote"] or "") and l["speaker"] == "narrator"
                                    for l in self.lines if l["beat"] == beat))
        self.assertTrue(any(l["beat"] == "5" and l["quote"] == MEMORY_VERSE for l in self.lines),
                        "the angel's 2:11 words are heard in the story")

    def test_memory_verse(self):
        hits = [l for l in self.lines
                if l["beat"] == RECAP_BEAT and l["speaker"] == "narrator"
                and l.get("quote") == MEMORY_VERSE]
        self.assertEqual(len(hits), 1)
        self.assertEqual(hits[0]["ref"], MEMORY_REF)
        self.assertIn("Luke 2:11", hits[0]["caption"])
        self.assertIn("Luke", hits[0]["tts"])
        cfg = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
        self.assertEqual(cfg["memoryVerse"]["text"], MEMORY_VERSE)
        self.assertEqual(cfg["id"], "sp01")

    def test_text_faithful_words_left_out(self):
        for line in self.lines:
            with self.subTest(id=line["id"]):
                text = " ".join(words(line["caption"] + " " + line["tts"]))
                for bad in FORBIDDEN:
                    self.assertIsNone(re.search(r"\b" + re.escape(bad) + r"s?\b", text), bad)

    def test_pip_never_quotes_scripture(self):
        for line in self.lines:
            if line["speaker"] == "pip":
                with self.subTest(id=line["id"]):
                    self.assertIsNone(line["quote"])
                    self.assertNotIn("“", line["caption"])
                    self.assertIsNone(line["ref"])

    def test_ends_with_next_episode_tease(self):
        last = self.lines[-1]
        self.assertEqual((last["id"], last["beat"], last["speaker"]), ("E.1", "E", "pip"))
        self.assertEqual(last["caption"], "Merry Christmas! Next time: a really big boat!")


if __name__ == "__main__":
    unittest.main()
