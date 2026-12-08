"""Per-frame voiced/silent mask (30 fps) for each ep04 VO file, used to place
estimated caption word timings only on voiced frames.
Writes src/episodes/ep04/voiced.json. Requires ffmpeg. Run from project root."""
import array, json, math, os, subprocess
FPS, SR, THRESH = 30, 12000, 0.015
vo_dir = "public/ep04/vo"
out = {}
for name in sorted(os.listdir(vo_dir)):
    if not name.endswith(".wav"):
        continue
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(vo_dir, name), "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True).stdout
    a = array.array("h"); a.frombytes(raw)
    n = SR // FPS
    mask = ""
    for i in range(0, len(a), n):
        seg = a[i:i + n]
        rms = math.sqrt(sum(x * x for x in seg) / max(1, len(seg))) / 32768
        mask += "1" if rms > THRESH else "0"
    out["ep04/vo/" + name] = mask
json.dump(out, open("src/episodes/ep04/voiced.json", "w"), indent=1)
print({k: v.count("1") for k, v in out.items()})
