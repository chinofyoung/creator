"""Flag VO clips whose duration is far from what their word count predicts (possible TTS glitch)."""
import json, os, statistics, subprocess
EP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
PUB = os.path.abspath(f'{EP}/../../public/lf02/vo')
lines = json.load(open(f'{EP}/lines.json'))['lines']
rows = []
for l in lines:
    d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0',
                                       f"{PUB}/{l['id']}.wav"]).decode())
    rows.append((l['id'], len(l['tts'].split()), d))
med = statistics.median(w / d for _, w, d in rows)
print(f'median {med:.2f} words/s')
flag = []
for bid, w, d in rows:
    ratio = (w / d) / med
    mark = ' <-- FLAG' if ratio < 0.7 or ratio > 1.4 else ''
    if mark: flag.append(bid)
    print(f'{bid:5} words {w:3} dur {d:6.2f} wps {w / d:4.2f} ratio {ratio:4.2f}{mark}')
print('flagged:', flag)
