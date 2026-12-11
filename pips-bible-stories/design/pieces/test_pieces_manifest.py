"""Manifest tests for the pre-rendered paper pieces (P/public/pieces/pieces.json).

Run from this folder:  python3 -m unittest test_pieces_manifest
Entries with "hidden": true have no file; the file/alpha/pivot/size tests skip them.
Extra keys per entry are allowed (e.g. "at", "ppu", "shadow", later "collarboneY").
"""
import json
import os
import struct
import unittest
import zlib

HERE = os.path.dirname(os.path.abspath(__file__))
PUBLIC = os.path.normpath(os.path.join(HERE, "..", "..", "bible-stories", "public"))
MANIFEST = os.path.join(PUBLIC, "pieces", "pieces.json")

PIP_VIEWS = ("front", "3q", "side", "back")
PIP_PARTS = ("body", "belly", "head", "cap", "tuft", "cheek",
             "eye-open", "eye-wide", "eye-happy", "eye-squeeze", "eye-half",
             "brow", "beak-upper", "beak-lower", "wing-L", "wing-R", "tail", "feet", "scarf",
             # Task 7: feet modes from pip-gen feet() (perch on a twig, tuck in flight)
             "feet-perch", "feet-tuck")


# ------------------------------------------------------------------ stdlib PNG reader
def read_png(path):
    """Return (width, height, color_type, rows) where rows is a list of bytearrays (unfiltered)."""
    with open(path, "rb") as f:
        data = f.read()
    if data[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError("not a PNG: " + path)
    pos, idat, ihdr = 8, [], None
    while pos < len(data):
        ln, typ = struct.unpack(">I4s", data[pos:pos + 8])
        chunk = data[pos + 8:pos + 8 + ln]
        if typ == b"IHDR":
            ihdr = struct.unpack(">IIBBBBB", chunk)
        elif typ == b"IDAT":
            idat.append(chunk)
        elif typ == b"IEND":
            break
        pos += 12 + ln
    w, h, depth, ctype, _, _, interlace = ihdr
    if depth != 8 or interlace != 0:
        return w, h, ctype, None
    bpp = {6: 4, 2: 3, 0: 1, 4: 2}.get(ctype)
    if bpp is None:
        return w, h, ctype, None
    raw = zlib.decompress(b"".join(idat))
    stride = w * bpp
    rows, prev, i = [], bytearray(stride), 0
    for _ in range(h):
        ft = raw[i]
        line = bytearray(raw[i + 1:i + 1 + stride])
        i += 1 + stride
        if ft == 1:
            for x in range(bpp, stride):
                line[x] = (line[x] + line[x - bpp]) & 255
        elif ft == 2:
            for x in range(stride):
                line[x] = (line[x] + prev[x]) & 255
        elif ft == 3:
            for x in range(stride):
                left = line[x - bpp] if x >= bpp else 0
                line[x] = (line[x] + ((left + prev[x]) >> 1)) & 255
        elif ft == 4:
            for x in range(stride):
                a = line[x - bpp] if x >= bpp else 0
                b = prev[x]
                c = prev[x - bpp] if x >= bpp else 0
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                pr = a if (pa <= pb and pa <= pc) else (b if pb <= pc else c)
                line[x] = (line[x] + pr) & 255
        rows.append(line)
        prev = line
    return w, h, ctype, rows


def png_size(path):
    with open(path, "rb") as f:
        head = f.read(26)
    w, h = struct.unpack(">II", head[16:24])
    return w, h


def load_manifest():
    with open(MANIFEST) as f:
        return json.load(f)


def visible(man):
    return {k: v for k, v in man.items() if not v.get("hidden")}


def files_of(entry):
    """The piece PNG plus its baked shadow PNG, if any."""
    out = [entry["file"]]
    if isinstance(entry.get("shadow"), dict):
        out.append(entry["shadow"]["file"])
    return out


class PiecesManifestTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.man = load_manifest()
        cls.vis = visible(cls.man)

    def test_every_entry_file_exists(self):
        self.assertTrue(self.vis, "manifest has no visible pieces")
        for name, e in self.vis.items():
            for rel in files_of(e):
                self.assertTrue(os.path.isfile(os.path.join(PUBLIC, rel)), f"{name}: missing {rel}")
        for name, e in self.man.items():
            if e.get("hidden"):
                self.assertNotIn("file", e, f"{name}: hidden piece must not have a file")

    def test_scale_is_2(self):
        for name, e in self.vis.items():
            self.assertEqual(e.get("scale"), 2, name)

    def test_png_has_alpha_and_transparent_corners(self):
        for name, e in self.vis.items():
            for rel in files_of(e):
                w, h, ctype, rows = read_png(os.path.join(PUBLIC, rel))
                self.assertEqual(ctype, 6, f"{name}: {rel} is not RGBA")
                self.assertIsNotNone(rows, f"{name}: {rel} unsupported PNG layout")
                for (x, y) in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)):
                    self.assertEqual(rows[y][x * 4 + 3], 0, f"{name}: {rel} corner {(x, y)} not transparent")

    def test_pivot_inside_bounds(self):
        for name, e in self.vis.items():
            px, py = e["pivot"]
            self.assertTrue(0 <= px <= e["w"] and 0 <= py <= e["h"], f"{name}: pivot {e['pivot']} outside {e['w']}x{e['h']}")

    def test_dimensions_match_png(self):
        for name, e in self.vis.items():
            for rel in files_of(e):
                self.assertEqual(png_size(os.path.join(PUBLIC, rel)), (e["w"], e["h"]), f"{name}: {rel}")

    def test_file_path_convention(self):
        for name, e in self.vis.items():
            self.assertEqual(e["file"], f"pieces/{name}.png", name)

    def test_pip_parts_complete(self):
        for v in PIP_VIEWS:
            for part in PIP_PARTS:
                key = f"pip/{v}-{part}"
                self.assertIn(key, self.man, f"missing {key} (mark it hidden if the view hides it)")
        # the back view has no face
        for part in ("eye-open", "beak-upper", "brow", "cheek"):
            self.assertTrue(self.man[f"pip/back-{part}"].get("hidden"), f"pip/back-{part} should be hidden")

    def test_world_groups_present(self):
        """Task 5 world kit: every group has at least the listed pieces (D/pieces/WORLD.md)."""
        for group, names in WORLD_PIECES.items():
            for n in names:
                key = f"{group}/{n}"
                self.assertTrue(key in self.vis, f"missing world piece {key}")
                e = self.vis[key]
                self.assertIsInstance(e.get("stageScale"), (int, float), f"{key}: no stageScale")
                self.assertGreater(e["stageScale"], 0, key)


WORLD_PIECES = {
    "sky": ["night-void", "dawn", "day", "cloud-a", "cloud-b", "cloud-c", "cloud-d", "stars", "star-bright"],
    "light": ["glow-disc", "ray-fan", "light-sweep"],
    "water": ["deep", "wave-1", "wave-2", "wave-3", "sea-plate"],
    "land": ["hills-far", "hills-mid", "hills-near", "meadow", "stream"],
    "plants": ["grass-1", "grass-2", "grass-3", "flower-white", "flower-pink", "flower-yellow", "flower-coral",
               "bush-a", "bush-b", "tree-trunk", "tree-canopy", "sapling", "seeds"],
    "sun": ["rays", "petals", "disc"],
    "moon": ["crescent", "glow"],
    "fish": [f"fish-{k}-{p}" for k in "abcd" for p in ("body", "tail")]
            + ["whale-body", "whale-tail", "turtle-body", "turtle-flipper-front", "turtle-flipper-back"],
    "birds": ["dove-a", "dove-b", "teal-a", "teal-b", "gold-a", "gold-b"],
    "animals": ["lion-body", "lion-head", "lion-tail", "lamb-body", "lamb-head", "lamb-legs",
                "rabbit-body", "rabbit-head", "rabbit-ears",
                "elephant-body", "elephant-head", "elephant-legs", "elephant-legs-far", "elephant-tail",
                "giraffe-body", "giraffe-neck", "giraffe-head", "giraffe-legs", "giraffe-legs-far", "giraffe-tail"],
    "ui": [f"day-{i}" for i in range(1, 8)] + [f"daycard-{i}" for i in range(1, 8)]
          + ["title-plate", "verse-card", "end-plate",
             # Ep02 (episodes/ep02.py)
             "title-ep02", "verse-card-ep02", "end-tease-ep03",
             # sp01 (episodes/sp01.py)
             "title-sp01", "verse-card-sp01", "end-tease-sp01",
             # Ep03 (episodes/ep03.py)
             "title-ep03", "verse-card-ep03", "end-tease-ep04",
             # Ep04 (episodes/ep04.py)
             "title-ep04", "verse-card-ep04", "end-tease-ep05", "rainbow-pop"],
    # Ep02 "The Very First Garden" (episodes/ep02.py)
    "garden": [f"fruit-tree-{k}-{p}" for k in "abc" for p in ("trunk", "canopy")]
              + ["tree-life-trunk", "tree-life-canopy", "life-fruit",
                 "tree-knowledge-trunk", "tree-knowledge-canopy", "tree-knowledge-branch", "knowledge-fruit",
                 "river-four", "ground", "bare-land", "earth-mound", "mist-a", "mist-b",
                 "big-leaf-a", "big-leaf-b", "big-leaf-c", "leaf-clump", "fig-leaf", "thorn-sprig",
                 "sunrise-sky", "edge-glow", "garden-wall", "path"],
    "serpent": ["head", "coil-body", "slink-body"],
    # sp01 "The Very First Christmas" (episodes/sp01.py)
    "bethlehem": ["night-sky", "stars", "hills-far", "town-far", "street", "house-a", "house-b", "house-c", "house-d",
                  "inn", "inn-door", "window-folk", "crowd-a", "crowd-b", "lantern", "palm", "scroll", "road"],
    "nativity": ["shelter-back", "shelter-front", "manger-back", "manger-front", "straw-pile", "oil-lamp", "ledge",
                 "lamp-flame", "lamp-glow", "cow-body", "cow-head", "donkey-legs", "donkey-body", "donkey-head", "heart"],
    "shepherds": ["hills-far", "hills-mid", "hillside", "campfire", "flame-a", "flame-b", "fire-glow", "rock-a", "rock-b",
                  "fold-wall", "sheep-resting", "dawn-sky"],
    "angels": ["glory-wash", "glory-rays", "angel-glow", "angel-body", "angel-wing-L", "angel-wing-R",
               "host-a", "host-b", "host-c", "host-orb"],
    # Ep03 "Noah Builds a Boat" (episodes/ep03.py)
    "dryland": ["sky-golden", "hills-far", "houses-far", "field", "field-near", "house-noah", "tent",
                "cypress-a", "cypress-b", "stump", "log-pile"],
    "ark": ["shadow", "blocks", "ribs", "planks-low", "planks-high", "pitch-coat", "cabin", "roof", "door-closed", "door-open",
            "ramp", "ladder", "plank", "plank-stack", "saw", "pitch-pot", "pitch-brush", "cutaway"],
    "measure": ["cubit-ruler", "cubit-bracket", "field", "ark-outline"],
    "food": ["basket-grain", "basket-fruit", "sack", "sacks-pair", "jar", "jar-tall", "hay"],
    "pairs": ["zebra-legs-far", "zebra-tail", "zebra-body", "zebra-legs", "zebra-head", "bear-body", "bear-head"],
    # Ep04 "Safe in the Ark" (episodes/ep04.py)
    "sea": ["horizon", "wave-back", "wave-mid", "wave-front", "ark-ripple"],
    "weather": ["sky-overcast", "sky-rain", "cloud-a", "cloud-b", "cloud-c", "cloud-d", "clouds-left", "clouds-right",
                "rain-far", "rain-near", "wind-a", "wind-b", "wind-c"],
    "afloat": ["door-seam", "window-closed", "window-open", "roof-hatch", "roof-cover", "windows-lit",
               "closeup-room", "closeup-wall"],
    "interior": ["hold", "beam", "stall-a", "stall-b", "hay-bed", "lamp", "lamp-flame", "lamp-bloom",
                 "sleep-lamb", "sleep-lion", "sleep-bear", "sleep-zebra", "sleep-elephant", "sleep-giraffe",
                 "sleep-rabbit", "roost-pair"],
    "ararat": ["peaks-far", "peak-a", "peak-b", "peak-c", "peak-ark"],
    "flight": ["dove-a", "dove-b", "dove-perch", "dove-leaf", "olive-leaf", "raven-a", "raven-b"],
    "dryground": ["ground", "sprouts", "olive-tree", "olive-hill"],
}


if __name__ == "__main__":
    unittest.main()
