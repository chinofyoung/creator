#!/usr/bin/env python3
"""Dialog-first mix check for any episode (and its Shorts). Episode-agnostic: it only needs the rendered video,
the plan json and the composition id.

    python3 scripts/check_mix.py <video.mp4> <timeline.json> --comp Ep01 [--muted BED.wav] [--bed-gain DB] [--json OUT]
                         [--plan S2]

For every VO segment of the timeline (the episode's timeline.json, or one Short plan of shorts-timeline.json picked
with --plan, which has the same segment fields), it measures the loudness of the full mix and of the same window with the VO muted (the
composition rendered with inputProps {"muteVo": true}, music + SFX only). The non-VO bed must sit at least
12 dB under the full mix in every VO segment.

Also reported, and required:
  * integrated loudness of the whole video: -16 +/- 1 LUFS
  * true peak <= -1.5 dBTP
  * the bed's loudest momentary (400 ms) moment within 1 s of any VO, below the quietest VO segment
    (no SFX louder than the voice; music-only stretches with no VO are reported, not judged)

--comp    required: the composition the video was rendered from (e.g. Ep01, Ep01Short, Ep01Short2, Ep01Short3), so
          the muted bed is rendered from the right composition (no silent default).
--muted   an existing render of the muted bed (wav/mp4). Without it the script renders one with Remotion
          (`remotion render src/index.ts <comp> <tmp>.wav --codec=wav --props '{"muteVo":true}'`).
--plan    a key of a multi-plan file, e.g. shorts-timeline.json --plan S1 (with --comp Ep01Short) / S2 / S3.
--bed-gain  dB added to the bed measurements, for a mastered video whose bed render is unmastered
          (the mastering gain), so the margins stay like-for-like.

Exit 0 = pass, 1 = fail.
"""
import argparse
import json
import math
import os
import re
import subprocess
import sys
import tempfile

MARGIN_DB = 12.0
TARGET_I, TOL_I = -16.0, 1.0
MAX_TP = -1.5
FPS = 30


def ebur128(path, start=None, dur=None, framelog=False):
    cmd = ["ffmpeg", "-hide_banner", "-nostats"]
    if start is not None:
        cmd += ["-ss", f"{start:.3f}", "-t", f"{dur:.3f}"]
    cmd += ["-i", path, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"]
    err = subprocess.run(cmd, capture_output=True, text=True).stderr
    summ = err[err.rfind("Summary:"):]
    i = float(re.search(r"I:\s+(-?[\d.]+|-inf) LUFS", summ).group(1))
    tp_m = re.search(r"True peak:\s+Peak:\s+(-?[\d.]+|-inf)", summ)
    tp = float(tp_m.group(1)) if tp_m else float("nan")
    mom = []
    if framelog:
        for m in re.finditer(r"t:\s*([\d.]+)\s+TARGET:.*?M:\s*(-?[\d.]+|-inf)", err):
            mom.append((float(m.group(1)), float(m.group(2))))
    return i, tp, mom


def find_project(timeline):
    d = os.path.dirname(os.path.abspath(timeline))
    while d != "/":
        if os.path.exists(os.path.join(d, "src", "index.ts")):
            return d
        d = os.path.dirname(d)
    raise SystemExit("could not find the Remotion project (src/index.ts) above the timeline")


def render_bed(timeline, comp):
    proj = find_project(timeline)
    out = os.path.join(tempfile.mkdtemp(prefix="check_mix_"), f"{comp}-muted.wav")
    remotion = None
    d = proj
    while d != "/":
        cand = os.path.join(d, "node_modules", ".bin", "remotion")
        if os.path.exists(cand):
            remotion = cand
            break
        d = os.path.dirname(d)
    if not remotion:
        raise SystemExit("remotion CLI not found")
    print(f"rendering the muted bed: {comp} -> {out}", flush=True)
    r = subprocess.run([remotion, "render", "src/index.ts", comp, out, "--codec=wav", "--props", json.dumps({"muteVo": True})],
                       cwd=proj, capture_output=True, text=True)
    if r.returncode != 0:
        print(r.stderr[-2000:])
        raise SystemExit("muted render failed")
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("timeline")
    ap.add_argument("--muted")
    ap.add_argument("--comp", required=True, help="composition id the video was rendered from, e.g. Ep01 or Ep01Short")
    ap.add_argument("--bed-gain", type=float, default=0.0)
    ap.add_argument("--json")
    ap.add_argument("--plan")
    a = ap.parse_args()

    raw = json.load(open(a.timeline))
    if a.plan:
        raw = raw[a.plan]
    segs = raw["segments"] if isinstance(raw, dict) else raw
    fps = raw.get("fps", FPS) if isinstance(raw, dict) else FPS
    vo = [s for s in segs if s.get("audio") and s.get("voStartFrame") is not None]
    bed = a.muted or render_bed(a.timeline, a.comp)

    rows = []
    fails = []
    print(f"{'seg':6s} {'start s':>8s} {'dur s':>6s} {'mix LUFS':>9s} {'bed LUFS':>9s} {'margin':>7s}")
    for s in vo:
        t0 = s["voStartFrame"] / fps
        dur = float(s["voDurationSec"])
        mix_i, _, _ = ebur128(a.video, t0, dur)
        bed_i, _, _ = ebur128(bed, t0, dur)
        bed_i = bed_i + a.bed_gain if bed_i > -70 else bed_i
        margin = mix_i - bed_i
        ok = margin >= MARGIN_DB
        rows.append({"id": s["id"], "start": round(t0, 3), "dur": dur, "mix": mix_i, "bed": bed_i, "margin": round(margin, 1), "ok": ok})
        print(f"{s['id']:6s} {t0:8.2f} {dur:6.2f} {mix_i:9.1f} {bed_i:9.1f} {margin:7.1f}{'' if ok else '  FAIL'}")
        if not ok:
            fails.append(f"segment {s['id']}: bed only {margin:.1f} dB under the mix (need >= {MARGIN_DB})")

    whole_i, whole_tp, _ = ebur128(a.video)
    _, _, bed_mom = ebur128(bed, framelog=True)
    bed_mom = [(t, m + a.bed_gain) for t, m in bed_mom if not math.isinf(m)]
    # "no SFX louder than the voice" is judged where there is voice: each VO window plus 1 s either side.
    # Music-only stretches (e.g. a Short's montage) may be louder; their peak is reported for information.
    spans = [(r["start"] - 1.0, r["start"] + r["dur"] + 1.0) for r in rows]
    near = [(t, m) for t, m in bed_mom if any(a0 <= t <= b0 for a0, b0 in spans)]
    bed_max_t, bed_max = max(near, key=lambda x: x[1]) if near else (0.0, -120.0)
    all_t, all_max = max(bed_mom, key=lambda x: x[1]) if bed_mom else (0.0, -120.0)
    vo_min = min(r["mix"] for r in rows) if rows else float("nan")
    print()
    print(f"integrated loudness: {whole_i:.1f} LUFS (target {TARGET_I:.0f} +/- {TOL_I:.0f})")
    print(f"true peak:           {whole_tp:.1f} dBTP (max {MAX_TP})")
    print(f"bed loudest moment near VO (+/-1 s): {bed_max:.1f} LUFS momentary at {bed_max_t:.1f} s; quietest VO segment {vo_min:.1f} LUFS")
    print(f"bed loudest moment anywhere:         {all_max:.1f} LUFS momentary at {all_t:.1f} s (music-only stretches; info)")
    if rows:
        print(f"smallest margin:     {min(r['margin'] for r in rows):.1f} dB over {len(rows)} VO segments")
    else:
        print("smallest margin:     (no VO segment in this window)")
    if abs(whole_i - TARGET_I) > TOL_I:
        fails.append(f"integrated {whole_i:.1f} LUFS outside {TARGET_I} +/- {TOL_I}")
    if whole_tp > MAX_TP:
        fails.append(f"true peak {whole_tp:.1f} dBTP above {MAX_TP}")
    if rows and bed_max >= vo_min:
        fails.append(f"the bed peaks at {bed_max:.1f} LUFS momentary, at or above the quietest VO ({vo_min:.1f})")
    if a.json:
        json.dump({"segments": rows, "integrated": whole_i, "truePeak": whole_tp, "bedMaxMomentary": bed_max,
                   "bedMaxAt": bed_max_t, "fails": fails}, open(a.json, "w"), indent=1)
    if fails:
        print("\nFAIL")
        for f in fails:
            print("  - " + f)
        return 1
    print("\nPASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
