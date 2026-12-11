"""Tests for the Adam and Eve paper pieces (group "people") and their scene props ("people-props").

Run from this folder:  python3 -m unittest test_people_pieces

Modesty rules (spec "Adam and Eve framing", user decision 2026-12-10, option a):
  * shoulders up only: no torso piece of any kind exists in the manifest;
  * each person's shoulder piece carries the collarbone line ("collarboneY", piece units in the
    person frame, origin = base of the neck) that <ShouldersUpPerson> clips at;
  * the shoulder art itself already stops at that line (it is cut off there, +8 PNG px of
    paper-edge wobble at most), so even an unclipped piece shows nothing below the collarbone.
"""
import json
import os
import unittest

from test_pieces_manifest import MANIFEST, PUBLIC, read_png

WHO = ("adam", "eve")
VIEWS = ("front", "3q")
FORBIDDEN = ("torso", "body", "chest", "robe")
# Ep02, Gen 3:21: the only clothing pieces. Each sits on the shoulder band and stops at the collarbone like the band.
TUNICS = ("people/adam-tunic", "people/eve-tunic")
HEAD_PARTS = ("hair-back", "head", "nose", "blush", "hair",
              "eye-bead-L", "eye-bead-R", "eye-wide-L", "eye-wide-R",
              "eye-happy-L", "eye-happy-R", "eye-closed-L", "eye-closed-R",
              "brow-L", "brow-R", "mouth-smile", "mouth-o", "mouth-soft",
              # Ep02: waking / ashamed eyes, worried and sad mouths
              "eye-half-L", "eye-half-R", "mouth-worry", "mouth-sad")
BODY_PARTS = ("neck", "shoulders",
              "upper-L", "upper-R", "forearm-L", "forearm-R",
              "hand-open-L", "hand-open-R", "hand-reach-L", "hand-reach-R")
EXTRA = {"adam": ("beard",), "eve": ("locks", "flower")}
ALPHA_MIN = 8   # ignore the faintest anti-aliasing


def load():
    with open(MANIFEST) as f:
        return json.load(f)


def last_opaque_row(path):
    w, h, ctype, rows = read_png(path)
    if ctype != 6 or rows is None:
        raise AssertionError(f"{path}: expected 8-bit RGBA, got colour type {ctype}")
    for y in range(h - 1, -1, -1):
        r = rows[y]
        if any(r[x * 4 + 3] > ALPHA_MIN for x in range(w)):
            return y
    return -1


class PeoplePieces(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.man = load()
        cls.people = {k: v for k, v in cls.man.items() if k.startswith("people/")}

    def test_people_group_exported(self):
        self.assertTrue(self.people, "no people/* pieces in pieces.json")

    def test_no_torso_pieces(self):
        for name in self.people:
            low = name.lower()
            for bad in FORBIDDEN:
                self.assertNotIn(bad, low, f"{name}: people pieces must not include a {bad}")

    def test_parts_complete(self):
        for who in WHO:
            for view in VIEWS:
                for part in HEAD_PARTS + tuple(f for f in EXTRA[who]):
                    self.assertIn(f"people/{who}-{view}-{part}", self.people)
            for part in BODY_PARTS:
                self.assertIn(f"people/{who}-{part}", self.people)

    def test_shoulders_have_collarbone_meta(self):
        for who in WHO:
            e = self.people.get(f"people/{who}-shoulders")
            self.assertIsNotNone(e, f"missing people/{who}-shoulders")
            cy = e.get("collarboneY")
            self.assertIsInstance(cy, (int, float), f"{who}-shoulders: collarboneY must be a number")
            self.assertGreater(cy, 0, "collarbone sits below the base of the neck (+y down)")
            # the shoulder piece's pivot is the person origin (base of the neck)
            self.assertEqual(e.get("at"), [0, 0], f"{who}-shoulders pivot must be the person origin")

    def test_shoulder_piece_bottom_at_or_above_collarbone_plus_8px(self):
        for who in WHO:
            e = self.people[f"people/{who}-shoulders"]
            cut = e["pivot"][1] + e["collarboneY"] * e["ppu"]   # collarbone, PNG rows
            for key in ("file",):
                bottom = last_opaque_row(os.path.join(PUBLIC, e[key]))
                self.assertLessEqual(bottom, cut + 8,
                                     f"{who}-shoulders art reaches row {bottom}, collarbone is row {cut:.1f}")

    def test_clothing_only_the_gen_3_21_tunics(self):
        for name in self.people:
            if "tunic" in name:
                self.assertIn(name, TUNICS, f"{name}: the only clothing pieces are the Gen 3:21 tunics")
        for name in TUNICS:
            self.assertIn(name, self.people)

    def test_tunic_bottom_at_or_above_collarbone_plus_8px(self):
        for name in TUNICS:
            e = self.people[name]
            self.assertEqual(e.get("at"), [0, 0], f"{name} pivot must be the person origin")
            cut = e["pivot"][1] + e["collarboneY"] * e["ppu"]
            bottom = last_opaque_row(os.path.join(PUBLIC, e["file"]))
            self.assertLessEqual(bottom, cut + 8, f"{name} reaches row {bottom}, collarbone is row {cut:.1f}")

    def test_fig_leaves_cover_the_cut_line(self):
        """Gen 3:7 coverings: one piece in the person frame whose leaves start above the collarbone (they are drawn
        in front of the clip and hide the cut edge)."""
        e = self.people.get("people/fig-leaves")
        self.assertIsNotNone(e, "missing people/fig-leaves")
        self.assertEqual(e.get("at"), [0, 0])
        cb = self.people["people/adam-shoulders"]["collarboneY"]
        w, h, ctype, rows = read_png(os.path.join(PUBLIC, e["file"]))
        top = next(y for y in range(h) if any(rows[y][x * 4 + 3] > ALPHA_MIN for x in range(w)))
        cut = e["pivot"][1] + cb * e["ppu"]
        self.assertLess(top, cut - 20, "fig leaves must start well above the collarbone line")

    def test_props_group_exported(self):
        props = [k for k in self.man if k.startswith("people-props/")]
        for n in ("backdrop", "bush-a", "bush-b", "leaf-big", "daisy-white", "daisy-pink",
                  "lamb", "rabbit", "lion-cub", "bird", "butterfly", "tree"):
            self.assertIn(f"people-props/{n}", props)



# sp01 full clothed figures (figures.py, episodes/sp01.py LOOKS). Clothed bodies are allowed here (cast/ only).
CAST_WHO = ("mary", "joseph", "shepherd-elder", "shepherd-young", "shepherd-boy")
CAST_HEAD = ("back", "head", "nose", "blush", "covering", "brow-L", "brow-R") + tuple(
    f"eyes-{k}" for k in ("bead", "wide", "happy", "closed", "half")) + tuple(f"mouth-{k}" for k in ("soft", "smile", "o", "talk"))
CAST_VIEW = ("feet", "body", "body-kneel")
CAST_ARM = ("neck", "upper", "forearm") + tuple(f"hand-{p}-{s}" for p in ("open", "rest", "grip", "point", "wave") for s in "LR")
FACE_WORDS = ("eye", "mouth", "nose", "brow", "face", "head", "blush", "hand", "arm")


class CastPieces(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.man = load()
        cls.cast = {k: v for k, v in cls.man.items() if k.startswith("cast/")}
        cls.angels = {k: v for k, v in cls.man.items() if k.startswith("angels/")}

    def test_cast_parts_complete(self):
        for who in CAST_WHO:
            for view in ("front", "3q"):
                for part in CAST_HEAD + CAST_VIEW:
                    self.assertIn(f"cast/{who}-{view}-{part}", self.cast)
            for part in CAST_ARM:
                self.assertIn(f"cast/{who}-{part}", self.cast)
        for n in ("crook", "crook-small", "baby-sleep", "baby-awake"):
            self.assertIn(f"cast/{n}", self.cast)

    def test_cast_stage_scale(self):
        for k, v in self.cast.items():
            self.assertEqual(v.get("stageScale"), 1, k)

    def test_no_halo_anywhere(self):
        """Luke 2: no halos, no special glow on the baby; the only glow pieces are the angels' and lamp / fire light."""
        for k in self.man:
            self.assertNotIn("halo", k.lower(), k)
            self.assertNotIn("comet", k.lower(), k)
            self.assertNotIn("star-of", k.lower(), k)
        for k in self.cast:
            self.assertNotIn("glow", k, f"{k}: no glow pieces on the cast (baby included)")

    def test_angels_have_no_face_or_hands(self):
        """angels are faceless glowing paper shapes: never a person, never a depiction of God."""
        self.assertTrue(self.angels, "no angels/* pieces")
        for k in self.angels:
            part = k.split("/", 1)[1].lower()
            for bad in FACE_WORDS:
                self.assertNotIn(bad, part, f"{k}: angels must not have {bad} parts")



# Ep03 Noah's family (episodes/ep03.py LOOKS, group "family"): the same Person-kit parts as sp01's cast.
FAMILY_WHO = ("noah", "noah-wife", "shem", "ham", "japheth", "shem-wife", "ham-wife", "japheth-wife")
# Ep03 content rulings: no water, rain, storm or cloud pieces in the episode's own groups; nothing here stands for God
EP03_GROUPS = ("dryland/", "ark/", "measure/", "food/", "pairs/", "family/")
EP03_FORBIDDEN = ("rain", "storm", "cloud", "water", "wave", "flood", "drown", "god", "halo", "glow")


class FamilyPieces(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.man = load()
        cls.family = {k: v for k, v in cls.man.items() if k.startswith("family/")}

    def test_family_parts_complete(self):
        for who in FAMILY_WHO:
            for view in ("front", "3q"):
                for part in CAST_HEAD + CAST_VIEW:
                    self.assertIn(f"family/{who}-{view}-{part}", self.family)
            for part in CAST_ARM:
                self.assertIn(f"family/{who}-{part}", self.family)
            self.assertIn(f"family/{who}-hand-grip-back-L", self.family)
        self.assertIn("family/hammer", self.family)
        self.assertIn("family/noah-front-beard", self.family, "Noah has his grey beard")

    def test_family_stage_scale(self):
        for k, v in self.family.items():
            self.assertEqual(v.get("stageScale"), 1, k)

    def test_ep03_pieces_have_no_water_storm_or_god_shapes(self):
        for k in self.man:
            if k.startswith(EP03_GROUPS):
                # whole name words only ("basket-grain" is not rain); the Person-kit waving hand is not water
                words = set(k.split("/", 1)[1].lower().replace("hand-wave", "hand").split("-"))
                for bad in EP03_FORBIDDEN:
                    self.assertNotIn(bad, words, f"{k}: Ep03 pieces show no {bad}")

    def test_cubit_helpers_are_one_cubit_in_person_units(self):
        """measure/cubit-ruler and cubit-bracket are drawn in person units (stageScale 1, pivot = elbow end), so they
        match a <Person> forearm + open hand at the same scale: ~67 units (36 forearm + ~31 hand) = 201 PNG px."""
        for n in ("measure/cubit-ruler", "measure/cubit-bracket"):
            e = self.man[n]
            self.assertEqual(e.get("stageScale"), 1, n)
            self.assertEqual(e.get("at"), [0, 0], n)
            right = e["w"] - e["pivot"][0]
            # 201 px of cubit plus the export pad / paper-shadow bleed (the ruler's drop shadow pads it wider)
            self.assertTrue(67 * 3 <= right <= 67 * 3 + 45, f"{n}: reaches {right} px right of the elbow")



EP04_GROUPS = ("sea/", "weather/", "afloat/", "interior/", "ararat/", "flight/", "dryground/")
EP04_FORBIDDEN = ("storm", "thunder", "lightning", "drown", "star", "stars", "halo", "god", "dark", "debris",
                  "person", "people", "body", "bodies", "rainbow")
SEA_FORBIDDEN = ("man", "woman", "child", "animal", "lamb", "lion", "bear", "zebra", "elephant", "giraffe", "rabbit",
                 "bird", "dove", "raven", "float", "floating", "log", "plank")


class Ep04Pieces(unittest.TestCase):
    """Ep04 "Safe in the Ark": the flood is shown gently (spec / CONTENT-RULES)."""

    @classmethod
    def setUpClass(cls):
        cls.man = load()

    def _words(self, k):
        return set(k.split("/", 1)[1].lower().split("-"))

    def test_ep04_groups_exported(self):
        for g in EP04_GROUPS:
            self.assertTrue(any(k.startswith(g) for k in self.man), g)

    def test_ep04_names_have_no_scary_or_god_shapes(self):
        for k in self.man:
            if k.startswith(EP04_GROUPS):
                for bad in EP04_FORBIDDEN:
                    self.assertNotIn(bad, self._words(k), f"{k}: Ep04 pieces show no {bad}")

    def test_nothing_in_the_sea_group_but_water(self):
        for k in self.man:
            if k.startswith("sea/"):
                for bad in SEA_FORBIDDEN:
                    self.assertNotIn(bad, self._words(k), f"{k}: nothing floats in the water")

    def test_rainbow_only_on_the_end_tease_pop(self):
        rainbows = sorted(k for k in self.man if "rainbow" in k.lower())
        self.assertEqual(rainbows, ["ui/rainbow-pop"])


if __name__ == "__main__":
    unittest.main()
