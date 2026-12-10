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
FORBIDDEN = ("torso", "body", "chest", "robe", "tunic")
HEAD_PARTS = ("hair-back", "head", "nose", "blush", "hair",
              "eye-bead-L", "eye-bead-R", "eye-wide-L", "eye-wide-R",
              "eye-happy-L", "eye-happy-R", "eye-closed-L", "eye-closed-R",
              "brow-L", "brow-R", "mouth-smile", "mouth-o", "mouth-soft")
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

    def test_props_group_exported(self):
        props = [k for k in self.man if k.startswith("people-props/")]
        for n in ("backdrop", "bush-a", "bush-b", "leaf-big", "daisy-white", "daisy-pink",
                  "lamb", "rabbit", "lion-cub", "bird", "butterfly", "tree"):
            self.assertIn(f"people-props/{n}", props)


if __name__ == "__main__":
    unittest.main()
