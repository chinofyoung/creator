"""Checks lines.json for Ep04 against the World English Bible text (Genesis 7:6-8:19).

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
WEB_PATH = PROJECT / "text" / "web-genesis-7-8.txt"

BEAT_ORDER = ["0", "T", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "E"]
REQUIRED_BEATS = [b for b in BEAT_ORDER if b != "T"]
SPEAKERS = {"narrator", "pip"}
# First clause of Gen 8:1 (the WEB goes on "; and God made a wind…"). Captions close it with a period.
MEMORY_VERSE = "God remembered Noah, all the animals, and all the livestock that were with him in the ship"
MEMORY_REF = "Gen 8:1"
MEMORY_CARD = "Genesis 8:1"
RECAP_BEAT = "12"
END_TEASE = "Next time: a rainbow promise!"

# Spec anti-goals (whole words, case-insensitive; "die" must not match "obedience"):
# no death, drowning or destruction told (7:21-23 is not told); nothing violent or scary; no thunder/lightning
# (gentle rain only); nothing from Gen 8:20-22 (altar, offerings: Ep05); Gen 6:1-4 stays out.
FORBIDDEN = ("die", "died", "dies", "dying", "dead", "death", "drown", "drowned", "drowning", "destroy", "destroyed",
             "destruction", "perish", "perished", "kill", "killed", "violence", "violent", "evil", "wicked",
             "wickedness", "punish", "punished", "curse", "cursed", "sink", "sank", "sunk", "sinking", "swim",
             "swimming", "corpse", "bodies", "thunder", "lightning", "crash", "crashing", "burst", "scary",
             "terrible", "nephilim", "giants", "altar", "offering", "offerings", "sacrifice", "burnt", "smelled",
             "aroma")
FORBIDDEN_RE = re.compile(r"\b(" + "|".join(FORBIDDEN) + r")\b", re.I)
# Phrases from 7:21-23 and anything that puts people or animals in the water.
FORBIDDEN_PHRASES = ("all flesh", "breath of life", "every man", "only noah was left", "left behind",
                     "in the water", "into the water", "under the water", "outside the ark", "wiped out")
# "storm" and "scared" are the arc plan's own words (Pip's question, the big idea); allowed only on these lines.
WORD_ALLOWED_ON = {"storm": {"5.1", "11.1"}, "scared": {"5.1", "11.3"}, "rainbow": {"E.1"}}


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


def spoken(line):
    return line["caption"] + " " + line["tts"]


class QuoteTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.web = load_web_text()
        cls.data = load_lines()
        cls.lines = cls.data["lines"]
        cls.by_id = {l["id"]: l for l in cls.lines}

    def test_web_text_covers_gen_7_6_to_8_19(self):
        refs = [l.partition(" ")[0] for l in WEB_PATH.read_text(encoding="utf-8").splitlines()
                if l.strip() and not l.startswith("#")]
        want = [f"7:{v}" for v in range(6, 25)] + [f"8:{v}" for v in range(1, 20)]
        self.assertEqual(refs, want)
        self.assertIn(normalize(MEMORY_VERSE) + ";", self.web)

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
        # Narrator retellings say "God"; "Yahweh" is spoken only where the WEB is quoted verbatim (7:16).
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
        self.assertIn(MEMORY_CARD, hits[0]["caption"])
        self.assertIn("Genesis", hits[0]["tts"])
        # the verse is also heard once in the story (beat 6), like Ep03's 7.2
        story = [l["id"] for l in self.lines if l.get("quote") == MEMORY_VERSE and l["beat"] != RECAP_BEAT]
        self.assertEqual(story, ["6.1"])

    def test_episode_json_memory_verse_matches(self):
        cfg = json.loads((EPISODE / "episode.json").read_text(encoding="utf-8"))
        self.assertEqual(cfg["memoryVerse"]["text"], MEMORY_VERSE + ".")
        self.assertEqual(cfg["title"], "Safe in the Ark")

    def test_anti_goals_left_out(self):
        for line in self.lines:
            with self.subTest(id=line["id"]):
                text = spoken(line)
                m = FORBIDDEN_RE.search(text)
                self.assertIsNone(m, m and m[0])
                low = text.lower()
                for phrase in FORBIDDEN_PHRASES:
                    self.assertNotIn(phrase, low)

    def test_storm_scared_rainbow_only_where_allowed(self):
        for word, ok in WORD_ALLOWED_ON.items():
            rx = re.compile(r"\b" + word + r"\b", re.I)
            for line in self.lines:
                with self.subTest(word=word, id=line["id"]):
                    if line["id"] not in ok:
                        self.assertIsNone(rx.search(spoken(line)))

    def test_gentle_rain_only(self):
        # Rain is told, but only as rain: no "pouring", "flash", "roar", "crack", "boom", "waves crashing".
        for line in self.lines:
            with self.subTest(id=line["id"]):
                for bad in ("pour", "roar", "crack", "boom", "flash", "huge wave", "giant wave", "tossed"):
                    self.assertNotIn(bad, spoken(line).lower())

    def test_pip_never_quotes_scripture(self):
        for line in self.lines:
            if line["speaker"] == "pip":
                with self.subTest(id=line["id"]):
                    self.assertIsNone(line["quote"])
                    self.assertNotIn("“", line["caption"])

    def test_ends_with_next_episode_tease(self):
        last = self.lines[-1]
        self.assertEqual((last["beat"], last["speaker"]), ("E", "pip"))
        self.assertEqual(last["caption"], END_TEASE)

    def test_ark_is_never_inside_a_quote(self):
        # This WEB edition says "ship"; "ark" is the narrator's / Pip's word (introduced in Ep03 4.3), never quoted.
        self.assertIsNone(re.search(r"\bark\b", self.web, re.I))
        for line in self.lines:
            with self.subTest(id=line["id"]):
                self.assertIsNone(re.search(r"\bark\b", line.get("quote") or "", re.I))

    def test_pip_question_asked_once(self):
        pip_q = [l["id"] for l in self.lines
                 if l["speaker"] == "pip" and "was noah scared in the big storm?" in l["caption"].lower()]
        self.assertEqual(pip_q, ["5.1"], "Pip asks the arc plan's question once, in beat 5")
        answer = self.by_id["5.2"]
        self.assertEqual(answer["speaker"], "narrator")
        self.assertIn("doesn’t tell us how Noah felt", answer["caption"], "the text is silent; we say so")

    def test_required_story_moments_in_order(self):
        # The spec's must-tell moments, in the order the text gives them.
        caps = [normalize(l["caption"]).lower() for l in self.lines]
        moments = [
            "yahweh shut him in",                         # 7:16, the safety beat
            "forty days and forty nights",                # 7:12
            "the ship floated on the surface of the waters",  # 7:18
            "the whole world was covered with water",     # arc plan wording for 7:19-20
            "one hundred fifty days",                     # 7:24
            normalize(MEMORY_VERSE).lower(),              # 8:1, the heart
            "god made a wind to pass over the earth",     # 8:1b
            "mountains of ararat",                        # 8:4
            "opened the window",                          # 8:6
            "raven",                                      # 8:7
            "no place to rest her foot",                  # 8:9, dove 1
            "olive leaf",                                 # 8:11, dove 2
            "she didn't return",                          # 8:12, dove 3
            "the surface of the ground was dry",          # 8:13
            '"go out of the ship',                        # 8:16
            "noah went out",                              # 8:18
        ]
        pos = -1
        for m in moments:
            with self.subTest(moment=m):
                hits = [i for i, c in enumerate(caps) if m in c]
                self.assertTrue(hits, m)
                first_after = [i for i in hits if i >= pos]
                self.assertTrue(first_after, f"{m!r} out of order")
                pos = first_after[0]

    def test_dove_sent_three_times(self):
        dove = [l["id"] for l in self.lines if l["speaker"] == "narrator" and re.search(r"sent (out )?the dove|sent out a dove", l["caption"])]
        self.assertEqual(dove, ["8.3", "9.1", "9.5"])

    def test_ends_before_the_altar(self):
        # Ep04 ends with everyone out of the ship (8:19); 8:20-22 is Ep05.
        refs = " ".join(l["ref"] or "" for l in self.lines)
        for r in ("8:20", "8:21", "8:22", "9:"):
            self.assertNotIn(r, refs)
        story = [l for l in self.lines if l["beat"] == "10"]
        self.assertIn("Noah went out", " ".join(l["caption"] for l in story))


if __name__ == "__main__":
    unittest.main()
