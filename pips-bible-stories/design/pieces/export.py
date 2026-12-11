#!/usr/bin/env python3
"""Render paper pieces to transparent PNGs and update pieces.json.

usage:  python3 export.py <group>[,<group>...]|all|world   (groups: see GROUPS)

For every piece spec (name, svg in the group's own frame, pivot, shadow):
  1. measure: one headless-Chrome pass computes each piece's geometric bbox (getBBox)
  2. box: bbox + padding (paper wobble, stroke widths, shadow blur), snapped so the
     pivot lands on a whole PNG pixel; PPU PNG pixels per user unit
  3. render: P/public/pieces/<group>/<name>.png        paper pass (#piecePaper)
             P/public/pieces/<group>/<name>.shadow.png shadow pass (#pieceShadow), same box
  4. manifest: P/public/pieces/pieces.json, entries replaced for that group only
     { file, w, h, scale: 2, pivot: [px, py], ppu, at: [x, y] (pivot in group units),
       shadow: { file, dx, dy } (PNG px offset, applied in screen space by <Piece>) }
     Hidden parts get { "hidden": true } and no file.

PPU = 3: pieces are drawn at 1.5 screen px per unit (UNIT in P/src/kit/pieces.ts)
and stored at 2x that ("scale": 2), so Pip (~175 units) stays crisp to ~525 px tall.
"""
import concurrent.futures as cf
import html
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import paper  # noqa: E402

PUBLIC = os.path.normpath(os.path.join(HERE, "..", "..", "bible-stories", "public"))
OUT_DIR = os.path.join(PUBLIC, "pieces")
MANIFEST = os.path.join(OUT_DIR, "pieces.json")
# Headless browser: $CHROME if set (e.g. on Windows or Linux), else the macOS Google Chrome app.
CHROME = os.environ.get("CHROME") or "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

UNIT = 1.5          # screen px per user unit at Piece scale 1
SCALE = 2           # PNG is stored at 2x
PPU = UNIT * SCALE  # PNG px per user unit
PAD_SHADOW = 14     # 3 sigma blur (10.5) + wobble + half the widest stroke
PAD_FLAT = 5

GROUPS = {"pip": "pip", "people": "people", "people-props": "people_props"}  # group -> module name
# world kit: world.py has one specs function per group ("module:function"); it puts the shared kit
# (worldkit.py) and the per-episode pieces (episodes/epNN.py) together
WORLD_GROUPS = ("sky", "light", "water", "land", "plants", "sun", "moon", "fish", "birds", "animals", "garden", "serpent",
                "bethlehem", "nativity", "shepherds", "angels", "cast", "dryland", "ark", "measure", "food", "pairs", "family",
                "sea", "weather", "afloat", "interior", "ararat", "flight", "dryground", "ui")
GROUPS.update({g: f"world:{g}" for g in WORLD_GROUPS})


def load_group(group):
    modname, _, fn = GROUPS[group].partition(":")
    mod = __import__(modname)
    if fn:
        return getattr(mod, "specs_" + fn)(), []
    return mod.specs(), list(getattr(mod, "HIDDEN", []))


def chrome(args, timeout=120):
    return subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                           "--force-device-scale-factor=1", "--no-first-run",
                           "--no-default-browser-check"] + args,
                          capture_output=True, text=True, timeout=timeout)


def measure(specs, tmp):
    body = "".join(f'<g id="m{i}">{s["svg"]}</g>' for i, s in enumerate(specs))
    page = ('<!DOCTYPE html><html><body>'
            f'<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><defs>{paper.FILTERS}{paper.SPLIT_FILTERS}</defs>{body}</svg>'
            '<pre id="out"></pre><script>'
            'const r={};document.querySelectorAll("svg > g[id^=m]").forEach(g=>{const b=g.getBBox();r[g.id]=[b.x,b.y,b.width,b.height]});'
            'document.getElementById("out").textContent=JSON.stringify(r);'
            '</script></body></html>')
    path = os.path.join(tmp, "measure.html")
    with open(path, "w") as f:
        f.write(page)
    res = chrome([f"--user-data-dir={tmp}/ud-measure", "--dump-dom", "file://" + path])
    m = re.search(r'<pre id="out">([^<]*)</pre>', res.stdout)
    if not m:
        raise RuntimeError("measure failed:\n" + res.stderr[-2000:])
    boxes = json.loads(html.unescape(m.group(1)))
    return [boxes[f"m{i}"] for i in range(len(specs))]


def layout(spec, bbox):
    bx, by, bw, bh = bbox
    if bw <= 0 or bh <= 0:
        raise ValueError(f"{spec['name']}: empty bbox")
    pad = spec.get("pad", PAD_SHADOW if spec["shadow"] else PAD_FLAT)   # world pieces with baked filters set their own
    pv = spec["pivot"] or (bx + bw / 2, by + bh / 2)
    pvx, pvy = pv
    left = math.ceil((pvx - (bx - pad)) * PPU)
    right = math.ceil((bx + bw + pad - pvx) * PPU)
    top = math.ceil((pvy - (by - pad)) * PPU)
    bottom = math.ceil((by + bh + pad - pvy) * PPU)
    if min(left, right, top, bottom) < 0:
        raise ValueError(f"{spec['name']}: pivot {pv} outside padded bbox {bbox}")
    return dict(w=left + right, h=top + bottom, pivot=[left, top], at=[round(pvx, 3), round(pvy, 3)],
                viewbox=(pvx - left / PPU, pvy - top / PPU, (left + right) / PPU, (top + bottom) / PPU))


def render_one(job, attempts=4):
    """One headless-Chrome screenshot. Chrome occasionally hangs on exit, so each try has a
    short timeout and the PNG is written to a temp name and only moved into place when the
    process finished cleanly."""
    html_path, png_path, w, h, ud = job
    tmp_png = png_path + ".tmp.png"
    err = ""
    for k in range(attempts):
        if os.path.exists(tmp_png):
            os.remove(tmp_png)
        try:
            res = chrome([f"--user-data-dir={ud}-{k}", "--default-background-color=00000000",
                          f"--window-size={w},{h}", f"--screenshot={tmp_png}", "file://" + html_path],
                         timeout=40)
            err = res.stderr[-1500:]
        except subprocess.TimeoutExpired:
            err = "timeout"
            continue
        if os.path.isfile(tmp_png) and os.path.getsize(tmp_png) > 0:
            os.replace(tmp_png, png_path)
            return png_path
    raise RuntimeError(f"render failed for {png_path} after {attempts} tries: {err}")


def export_group(group):
    specs, hidden = load_group(group)
    names = [s["name"] for s in specs]
    dupes = {n for n in names if names.count(n) > 1}
    if dupes:
        raise ValueError(f"duplicate piece names: {sorted(dupes)}")
    clash = set(names) & set(hidden)
    if clash:
        raise ValueError(f"pieces both drawn and hidden: {sorted(clash)}")

    tmp = tempfile.mkdtemp(prefix=f"pieces-{group}-")
    gdir = os.path.join(OUT_DIR, group)
    # Render into a staging folder next to the group's folder and swap it in only when every PNG rendered,
    # so a failed export never leaves the group half-deleted.
    os.makedirs(OUT_DIR, exist_ok=True)
    stage = tempfile.mkdtemp(prefix=f".{group}-staging-", dir=OUT_DIR)
    ok = False
    try:
        boxes = measure(specs, tmp)
        entries, jobs = {}, []
        for i, (spec, bbox) in enumerate(zip(specs, boxes)):
            lay = layout(spec, bbox)
            name = spec["name"]
            rel = f"pieces/{name}.png"
            entry = dict(file=rel, w=lay["w"], h=lay["h"], scale=SCALE, pivot=lay["pivot"], ppu=PPU, at=lay["at"])
            entry.update(spec.get("meta", {}))   # extra per-piece keys, e.g. people/<who>-shoulders "collarboneY"
            passes = [("paper", rel)]
            if spec["shadow"]:
                srel = f"pieces/{name}.shadow.png"
                k = spec.get("shadow_k", 1.0)   # world pieces drawn in frame px inside scale(k)
                entry["shadow"] = dict(file=srel, dx=round(paper.PIECE_SHADOW_DX * k * PPU, 3),
                                       dy=round(paper.PIECE_SHADOW_DY * k * PPU, 3))
                passes.append(("shadow", srel))
            for pname, prel in passes:
                svg = paper.paper_svg(spec["svg"], lay["w"], lay["h"], lay["viewbox"], pass_=pname)
                hp = os.path.join(tmp, f"p{i}-{pname}.html")
                with open(hp, "w") as f:
                    f.write(paper.paper_html(svg))
                staged = os.path.join(stage, os.path.relpath(os.path.join(PUBLIC, prel), gdir))
                os.makedirs(os.path.dirname(staged), exist_ok=True)
                jobs.append((hp, staged, lay["w"], lay["h"], os.path.join(tmp, f"ud{len(jobs)}")))
            entries[name] = entry
        with cf.ThreadPoolExecutor(max_workers=6) as ex:
            for _ in ex.map(render_one, jobs):
                pass
        # swap: the old folder moves aside, the staged one takes its place, then the old one goes
        old = None
        if os.path.isdir(gdir):
            old = tempfile.mkdtemp(prefix=f".{group}-old-", dir=OUT_DIR)
            os.rmdir(old)
            os.replace(gdir, old)
        os.replace(stage, gdir)
        ok = True
        if old:
            shutil.rmtree(old, ignore_errors=True)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
        if not ok:
            shutil.rmtree(stage, ignore_errors=True)

    for h in hidden:
        entries[h] = {"hidden": True}
    man = {}
    if os.path.isfile(MANIFEST):
        with open(MANIFEST) as f:
            man = json.load(f)
    man = {k: v for k, v in man.items() if not k.startswith(group + "/")}
    man.update(entries)
    with open(MANIFEST, "w") as f:
        json.dump(dict(sorted(man.items())), f, indent=1)
        f.write("\n")
    print(f"{group}: {len(specs)} pieces ({len(jobs)} PNGs), {len(hidden)} hidden -> {MANIFEST}")


def main(argv):
    if len(argv) == 2 and argv[1] == "all":
        groups = list(GROUPS)
    elif len(argv) == 2 and argv[1] == "world":
        groups = list(WORLD_GROUPS)
    else:
        groups = argv[1].split(",") if len(argv) == 2 else []
    if not groups or any(g not in GROUPS for g in groups):
        print(__doc__.strip().splitlines()[2])
        print("groups:", ", ".join(GROUPS))
        return 2
    for g in groups:
        export_group(g)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
