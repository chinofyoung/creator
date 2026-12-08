# Review package Ep2 Task 2 (new files; no git)

=== NEW FILE: episodes/ep02-eiffel-tower/SCRIPT.md
     1	# Ep 2: The Man Who Sold the Eiffel Tower: script
     2	
     3	## Episode script (exact copy)
     4	
     5	Each line is one voice clip, spoken by George.
     6	
     7	| # | Caption | TTS text | Visual |
     8	|---|---|---|---|
     9	| 1 | In 1925, a man sold the Eiffel Tower. Then he sold it again. | In nineteen twenty-five, a man sold the Eiffel Tower. Then he sold it again. | Hook. The title card slams in: ribbon "HE SOLD THE EIFFEL TOWER..." and giant "TWICE", with a navy sunburst behind the tower silhouette. |
    10	| 2 | His name was Victor Lustig. He was a con man. | (same) | Tag "1925 · PARIS" stamps in. Lustig, dapper in a pinstripe suit, fedora and cane, tips his hat with a wink in front of a Paris skyline. |
    11	| 3 | He read in the paper that the tower was rusting, and cost a fortune to repair. | (same) | Lustig behind an open newspaper. The headline panel reads "TOWER IN NEED OF REPAIRS", and the tower drips rust flakes. |
    12	| 4 | So he forged some government papers, and invited scrap metal dealers to a fancy hotel. | (same) | An official-looking letter gets a wax seal and a "MINISTRY" stamp. Cut to a grand hotel suite with chandeliers; 4–5 dealers in bowler hats sit around a table. |
    13	| 5 | "Paris is selling the tower for scrap," he told them. "Seven thousand tons of iron. Top secret." | "Paris is selling the tower for scrap," he told them. "Seven thousand tons of iron. Top secret." | Lustig at the head of the table, finger to his lips. A blueprint of the tower is unrolled, with "7,000 TONS" stamped across it. Dealers lean in, eyes like coins. |
    14	| 6 | One dealer, André Poisson, wanted it badly. But his wife was suspicious. | One dealer, André Poisson, wanted it badly. But his wife was suspicious. | Poisson, round and eager, grins. His wife, arms crossed, raises one eyebrow beside him. |
    15	| 7 | So Lustig confessed he was a crooked official… and asked for a bribe. Now they believed him. | So Lustig confessed he was a crooked official... and asked for a bribe. Now they believed him. | Lustig leans in and whispers. A small envelope slides across the table. Poisson and his wife look at each other and nod: "Of course!" |
    16	| 8 | Poisson paid for the tower, plus the bribe. And Lustig caught the next train out of town. | (same) | A briefcase stuffed with banknotes snaps shut. A steam train pulls out with Lustig waving from the window, and the tower recedes. |
    17	| 9 | Poisson was too embarrassed to tell the police. | (same) | Poisson alone with a "SOLD" deed that crumbles. He hides his face under his hat. A police poster on the wall stays blank. |
    18	| 10 | So Lustig came back, and tried to sell it again. This time, the police heard. He escaped anyway. | So Lustig came back, and tried to sell it again. This time, the police heard. He escaped anyway. | Lustig returns at a second table, then police whistles and gendarmes burst in, but the chair is empty and spinning. Lustig's hat floats away out of a window. |
    19	| 11 | The Eiffel Tower? Still standing. Still not for sale. | The Eiffel Tower? Still standing. Still not for sale. | The tower stands heroic at sunset with a sunburst, and a small "NOT FOR SALE" sign hangs on its base. |
    20	| — | (end card) | — | The Ep 1 `EndCard`, unchanged. |
    21	
    22	**Sound effects** (ElevenLabs sound-generation):
    23	
    24	| Name | Prompt | Duration | Where |
    25	|---|---|---|---|
    26	| `slam` | Reuse `public/ep01/sfx/slam.wav` (copy it to `public/ep02/sfx/`). | — | Title, beat 1 |
    27	| `stamp` | Reuse the Ep 1 stamp. | — | Beat 2 tag, beat 4 ministry stamp, beat 5 "7,000 TONS" |
    28	| `ding` | Reuse the Ep 1 ding. | — | End card |
    29	| `paper` | "newspaper rustle and page snap" | 1.0 s | Beat 3 |
    30	| `chime` | "sparkly cash register cha-ching" | 1.2 s | Beat 8, briefcase |
    31	| `train` | "old steam train whistle and chugging departure" | 3.0 s | Beat 8 |
    32	| `whistle` | "french police whistle blasts, comedic" | 1.5 s | Beat 10 |
    33	| `whoosh` | Reuse the Ep 1 whoosh. | — | Beat 10, hat flying out |
    34	
    35	No music.

=== NEW FILE: episodes/ep02-eiffel-tower/lines.json
     1	{
     2	  "lines": [
     3	    {
     4	      "n": 1,
     5	      "caption": "In 1925, a man sold the Eiffel Tower. Then he sold it again.",
     6	      "tts": "In nineteen twenty-five, a man sold the Eiffel Tower. Then he sold it again.",
     7	      "visual": "Hook. Title card: ribbon \"HE SOLD THE EIFFEL TOWER...\" and giant \"TWICE\", navy sunburst behind the tower silhouette."
     8	    },
     9	    {
    10	      "n": 2,
    11	      "caption": "His name was Victor Lustig. He was a con man.",
    12	      "tts": "His name was Victor Lustig. He was a con man.",
    13	      "visual": "Tag \"1925 · PARIS\" stamps in. Lustig tips his hat with a wink in front of a Paris skyline."
    14	    },
    15	    {
    16	      "n": 3,
    17	      "caption": "He read in the paper that the tower was rusting, and cost a fortune to repair.",
    18	      "tts": "He read in the paper that the tower was rusting, and cost a fortune to repair.",
    19	      "visual": "Lustig behind a newspaper; headline \"TOWER IN NEED OF REPAIRS\"; tower drips rust flakes."
    20	    },
    21	    {
    22	      "n": 4,
    23	      "caption": "So he forged some government papers, and invited scrap metal dealers to a fancy hotel.",
    24	      "tts": "So he forged some government papers, and invited scrap metal dealers to a fancy hotel.",
    25	      "visual": "Letter gets wax seal and \"MINISTRY\" stamp. Hotel suite, 4-5 dealers in bowler hats."
    26	    },
    27	    {
    28	      "n": 5,
    29	      "caption": "\"Paris is selling the tower for scrap,\" he told them. \"Seven thousand tons of iron. Top secret.\"",
    30	      "tts": "\"Paris is selling the tower for scrap,\" he told them. \"Seven thousand tons of iron. Top secret.\"",
    31	      "visual": "Lustig finger to lips; blueprint stamped \"7,000 TONS\"; dealers lean in."
    32	    },
    33	    {
    34	      "n": 6,
    35	      "caption": "One dealer, André Poisson, wanted it badly. But his wife was suspicious.",
    36	      "tts": "One dealer, André Poisson, wanted it badly. But his wife was suspicious.",
    37	      "visual": "Poisson grins; wife arms crossed, one eyebrow raised."
    38	    },
    39	    {
    40	      "n": 7,
    41	      "caption": "So Lustig confessed he was a crooked official… and asked for a bribe. Now they believed him.",
    42	      "tts": "So Lustig confessed he was a crooked official... and asked for a bribe. Now they believed him.",
    43	      "visual": "Lustig whispers; envelope slides across; Poisson and wife nod."
    44	    },
    45	    {
    46	      "n": 8,
    47	      "caption": "Poisson paid for the tower, plus the bribe. And Lustig caught the next train out of town.",
    48	      "tts": "Poisson paid for the tower, plus the bribe. And Lustig caught the next train out of town.",
    49	      "visual": "Briefcase of banknotes snaps shut; steam train departs, tower recedes."
    50	    },
    51	    {
    52	      "n": 9,
    53	      "caption": "Poisson was too embarrassed to tell the police.",
    54	      "tts": "Poisson was too embarrassed to tell the police.",
    55	      "visual": "Poisson alone with crumbling \"SOLD\" deed; hides face under hat; blank police poster."
    56	    },
    57	    {
    58	      "n": 10,
    59	      "caption": "So Lustig came back, and tried to sell it again. This time, the police heard. He escaped anyway.",
    60	      "tts": "So Lustig came back, and tried to sell it again. This time, the police heard. He escaped anyway.",
    61	      "visual": "Second table, whistles, gendarmes burst in, chair empty and spinning, hat floats out window."
    62	    },
    63	    {
    64	      "n": 11,
    65	      "caption": "The Eiffel Tower? Still standing. Still not for sale.",
    66	      "tts": "The Eiffel Tower? Still standing. Still not for sale.",
    67	      "visual": "Tower heroic at sunset with sunburst; \"NOT FOR SALE\" sign at base."
    68	    }
    69	  ],
    70	  "sfx": [
    71	    {
    72	      "name": "paper",
    73	      "prompt": "newspaper rustle and page snap",
    74	      "duration": 1.0
    75	    },
    76	    {
    77	      "name": "chime",
    78	      "prompt": "sparkly cash register cha-ching",
    79	      "duration": 1.2
    80	    },
    81	    {
    82	      "name": "train",
    83	      "prompt": "old steam train whistle and chugging departure",
    84	      "duration": 3.0
    85	    },
    86	    {
    87	      "name": "whistle",
    88	      "prompt": "french police whistle blasts, comedic",
    89	      "duration": 1.5
    90	    }
    91	  ]
    92	}
=== NEW FILE: episodes/ep02-eiffel-tower/timeline.json
     1	{
     2	  "fps": 30,
     3	  "width": 1080,
     4	  "height": 1920,
     5	  "totalFrames": 1936,
     6	  "beats": [
     7	    {
     8	      "n": 1,
     9	      "caption": "In 1925, a man sold the Eiffel Tower. Then he sold it again.",
    10	      "vo": "ep02/vo/01.wav",
    11	      "voDurationSec": 5.857,
    12	      "startFrame": 0,
    13	      "durationInFrames": 191,
    14	      "voStartFrame": 9,
    15	      "sfx": [
    16	        {
    17	          "file": "ep02/sfx/slam.wav",
    18	          "atFrame": 2
    19	        }
    20	      ]
    21	    },
    22	    {
    23	      "n": 2,
    24	      "caption": "His name was Victor Lustig. He was a con man.",
    25	      "vo": "ep02/vo/02.wav",
    26	      "voDurationSec": 3.536,
    27	      "startFrame": 191,
    28	      "durationInFrames": 113,
    29	      "voStartFrame": 191,
    30	      "sfx": [
    31	        {
    32	          "file": "ep02/sfx/stamp.wav",
    33	          "atFrame": 203
    34	        }
    35	      ]
    36	    },
    37	    {
    38	      "n": 3,
    39	      "caption": "He read in the paper that the tower was rusting, and cost a fortune to repair.",
    40	      "vo": "ep02/vo/03.wav",
    41	      "voDurationSec": 4.726,
    42	      "startFrame": 304,
    43	      "durationInFrames": 148,
    44	      "voStartFrame": 304,
    45	      "sfx": [
    46	        {
    47	          "file": "ep02/sfx/paper.wav",
    48	          "atFrame": 310
    49	        }
    50	      ]
    51	    },
    52	    {
    53	      "n": 4,
    54	      "caption": "So he forged some government papers, and invited scrap metal dealers to a fancy hotel.",
    55	      "vo": "ep02/vo/04.wav",
    56	      "voDurationSec": 5.559,
    57	      "startFrame": 452,
    58	      "durationInFrames": 173,
    59	      "voStartFrame": 452,
    60	      "sfx": [
    61	        {
    62	          "file": "ep02/sfx/stamp.wav",
    63	          "atFrame": 504
    64	        }
    65	      ]
    66	    },
    67	    {
    68	      "n": 5,
    69	      "caption": "\"Paris is selling the tower for scrap,\" he told them. \"Seven thousand tons of iron. Top secret.\"",
    70	      "vo": "ep02/vo/05.wav",
    71	      "voDurationSec": 6.841,
    72	      "startFrame": 625,
    73	      "durationInFrames": 212,
    74	      "voStartFrame": 625,
    75	      "sfx": [
    76	        {
    77	          "file": "ep02/sfx/stamp.wav",
    78	          "atFrame": 731
    79	        }
    80	      ]
    81	    },
    82	    {
    83	      "n": 6,
    84	      "caption": "One dealer, André Poisson, wanted it badly. But his wife was suspicious.",
    85	      "vo": "ep02/vo/06.wav",
    86	      "voDurationSec": 5.555,
    87	      "startFrame": 837,
    88	      "durationInFrames": 173,
    89	      "voStartFrame": 837,
    90	      "sfx": []
    91	    },
    92	    {
    93	      "n": 7,
    94	      "caption": "So Lustig confessed he was a crooked official… and asked for a bribe. Now they believed him.",
    95	      "vo": "ep02/vo/07.wav",
    96	      "voDurationSec": 6.336,
    97	      "startFrame": 1010,
    98	      "durationInFrames": 197,
    99	      "voStartFrame": 1010,
   100	      "sfx": []
   101	    },
   102	    {
   103	      "n": 8,
   104	      "caption": "Poisson paid for the tower, plus the bribe. And Lustig caught the next train out of town.",
   105	      "vo": "ep02/vo/08.wav",
   106	      "voDurationSec": 5.908,
   107	      "startFrame": 1207,
   108	      "durationInFrames": 184,
   109	      "voStartFrame": 1207,
   110	      "sfx": [
   111	        {
   112	          "file": "ep02/sfx/chime.wav",
   113	          "atFrame": 1262
   114	        },
   115	        {
   116	          "file": "ep02/sfx/train.wav",
   117	          "atFrame": 1299
   118	        }
   119	      ]
   120	    },
   121	    {
   122	      "n": 9,
   123	      "caption": "Poisson was too embarrassed to tell the police.",
   124	      "vo": "ep02/vo/09.wav",
   125	      "voDurationSec": 2.933,
   126	      "startFrame": 1391,
   127	      "durationInFrames": 94,
   128	      "voStartFrame": 1391,
   129	      "sfx": []
   130	    },
   131	    {
   132	      "n": 10,
   133	      "caption": "So Lustig came back, and tried to sell it again. This time, the police heard. He escaped anyway.",
   134	      "vo": "ep02/vo/10.wav",
   135	      "voDurationSec": 7.074,
   136	      "startFrame": 1485,
   137	      "durationInFrames": 219,
   138	      "voStartFrame": 1485,
   139	      "sfx": [
   140	        {
   141	          "file": "ep02/sfx/whistle.wav",
   142	          "atFrame": 1595
   143	        },
   144	        {
   145	          "file": "ep02/sfx/whoosh.wav",
   146	          "atFrame": 1660
   147	        }
   148	      ]
   149	    },
   150	    {
   151	      "n": 11,
   152	      "caption": "The Eiffel Tower? Still standing. Still not for sale.",
   153	      "vo": "ep02/vo/11.wav",
   154	      "voDurationSec": 4.132,
   155	      "startFrame": 1704,
   156	      "durationInFrames": 142,
   157	      "voStartFrame": 1704,
   158	      "sfx": []
   159	    }
   160	  ],
   161	  "endCard": {
   162	    "startFrame": 1846,
   163	    "durationInFrames": 90,
   164	    "sfx": [
   165	      {
   166	        "file": "ep02/sfx/ding.wav",
   167	        "atFrame": 1852
   168	      }
   169	    ]
   170	  }
   171	}
=== NEW FILE: episodes/ep02-eiffel-tower/audio-report.md
     1	# Task 2 report: Ep 2 script, voice, SFX, timeline
     2	
     3	Status: DONE_WITH_CONCERNS. Total length is over budget (64.53 s at gap 0.2; target 55-62 s, frames 1650-1860). Controller decision needed.
     4	
     5	## Built
     6	- episodes/ep02-eiffel-tower/: SCRIPT.md, lines.json (11 lines + 4 new SFX), scripts/gen_audio.py, build_timeline.py, test_build_timeline.py, timeline.json, audio-report.md
     7	- Ep 1 scripts copied and parameterized with EP_DIR / EPN constants. plan_beats unchanged and place_sfx replaced with Ep 2 placements.
     8	- public/ep02/vo/01-11.wav; public/ep02/sfx/: slam, stamp, ding, whoosh (copied from ep01), paper, chime, train, whistle (generated).
     9	- Nothing under episodes/ep01-emu-war, public/ep01 or src touched.
    10	
    11	## TDD
    12	RED: copied test vs empty build_timeline.py -> ImportError (cannot import plan_beats). GREEN: after copy, 4 tests OK. Re-run after final timeline: 4 OK.
    13	
    14	## Result
    15	- gap 0.35 (default): 1986 frames = 66.2 s. gap 0.2 (floor): 1936 frames = 64.53 s. Still over 1860 / 62 s.
    16	- Spoken VO alone is about 58.9 s (+0.3 lead, +0.4 tail, +3 s end card = ~62.6 s with zero gaps), so no gap setting can fit. Per brief, lines were not cut. timeline.json is written with gap 0.2.
    17	- Options: raise TTS speed (1.05 -> ~1.15) which breaks the George-settings constraint, trim script lines, or relax the budget to ~65 s.
    18	- Characters used: 832 TTS (SFX generation not char-billed here). No TTS regenerated.
    19	
    20	## Timeline (gap 0.2) per-beat VO sec at gap 0.35 run
    21	1 5.86, 2 3.54, 3 4.73, 4 5.56, 5 6.84, 6 5.56, 7 6.34, 8 5.91, 9 2.93, 10 7.07, 11 4.13. All 0.34-0.49 s/word, nothing anomalous; no clip regenerated.
    22	
    23	## SFX placement (absolute frames, from beat start)
    24	slam b1 +2; stamp b2 +12; paper b3 +6; stamp b4 at 30% of beat (ministry stamp); stamp b5 at 50% ("7,000 TONS"); chime b8 at 30%; train b8 at 50%; whistle b10 at 50%; whoosh b10 at 80% (hat floating out); ding at end card +6. Beats 6, 7, 9, 11 have no SFX.
    25	
    26	## Concerns
    27	- Length over budget (above).
    28	- Line 5 quoting: not auditioned (no listening ability); TTS text keeps literal quote marks, duration 6.84 s for 17 words is normal. Controller/user should listen.
    29	- Ellipsis in line 7 TTS ("official... and") read 6.34 s for 17 words, fine.

=== NEW FILE: episodes/ep02-eiffel-tower/scripts/build_timeline.py
     1	import json, math, os, subprocess
     2	
     3	ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
     4	EP_DIR = 'ep02-eiffel-tower'
     5	EPN = 'ep02'  # public/<EPN> prefix
     6	EP = f'{ROOT}/episodes/{EP_DIR}'
     7	PUB = f'{ROOT}/public'
     8	FPS = 30
     9	
    10	
    11	def plan_beats(vo_durations, fps=30, lead_in=0.3, gap=0.35, tail=0.4, end_card=3.0):
    12	    beats = []
    13	    f0 = 0
    14	    last = len(vo_durations) - 1
    15	    for i, d in enumerate(vo_durations):
    16	        lead = lead_in if i == 0 else 0.0
    17	        sec = lead + d + gap + (tail if i == last else 0.0)
    18	        dur = math.ceil(sec * fps)
    19	        beats.append({
    20	            'n': i + 1,
    21	            'voDurationSec': round(d, 3),
    22	            'startFrame': f0,
    23	            'durationInFrames': dur,
    24	            'voStartFrame': f0 + round(lead * fps),
    25	            'sfx': [],
    26	        })
    27	        f0 += dur
    28	    ec = round(end_card * fps)
    29	    return {'fps': fps, 'width': 1080, 'height': 1920,
    30	            'totalFrames': f0 + ec, 'beats': beats,
    31	            'endCard': {'startFrame': f0, 'durationInFrames': ec}}
    32	
    33	
    34	def place_sfx(tl):
    35	    """SFX atFrame values are absolute composition frames. Choices documented in audio-report.md."""
    36	    b = {x['n']: x for x in tl['beats']}
    37	    f = lambda n, off: b[n]['startFrame'] + off
    38	    vend = lambda n: b[n]['voStartFrame'] + math.ceil(b[n]['voDurationSec'] * FPS)
    39	    s = lambda name, at: {'file': f'{EPN}/sfx/{name}.wav', 'atFrame': int(at)}
    40	    b[1]['sfx'] = [s('slam', f(1, 0) + 2)]
    41	    b[2]['sfx'] = [s('stamp', f(2, 12))]
    42	    b[3]['sfx'] = [s('paper', f(3, 6))]
    43	    b[4]['sfx'] = [s('stamp', f(4, round(b[4]['durationInFrames'] * 0.3)))]
    44	    b[5]['sfx'] = [s('stamp', f(5, round(b[5]['durationInFrames'] * 0.5)))]
    45	    b[8]['sfx'] = [s('chime', f(8, round(b[8]['durationInFrames'] * 0.3))),
    46	                   s('train', f(8, round(b[8]['durationInFrames'] * 0.5)))]
    47	    b[10]['sfx'] = [s('whistle', f(10, round(b[10]['durationInFrames'] * 0.5))),
    48	                    s('whoosh', f(10, round(b[10]['durationInFrames'] * 0.8)))]
    49	    tl['endCard']['sfx'] = [s('ding', tl['endCard']['startFrame'] + 6)]
    50	    return tl
    51	
    52	
    53	def probe(rel):
    54	    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
    55	                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())
    56	
    57	
    58	def main(gap=0.35):
    59	    lines = json.load(open(f'{EP}/lines.json'))['lines']
    60	    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
    61	    tl = place_sfx(plan_beats(durs, gap=gap))
    62	    for bt, l in zip(tl['beats'], lines):
    63	        bt['caption'] = l['caption']
    64	        bt['vo'] = f"{EPN}/vo/{l['n']:02d}.wav"
    65	    order = ['n', 'caption', 'vo', 'voDurationSec', 'startFrame', 'durationInFrames', 'voStartFrame', 'sfx']
    66	    tl['beats'] = [{k: b[k] for k in order} for b in tl['beats']]
    67	    all_sfx = [x for b in tl['beats'] for x in b['sfx']] + tl['endCard'].get('sfx', [])
    68	    for x in all_sfx:
    69	        if probe(x['file']) <= 0:
    70	            raise SystemExit(f"missing or empty sfx: {x['file']}")
    71	    json.dump(tl, open(f'{EP}/timeline.json', 'w'), indent=2, ensure_ascii=False)
    72	    print('totalFrames', tl['totalFrames'], 'sec', round(tl['totalFrames'] / FPS, 2))
    73	    for b in tl['beats']:
    74	        print(b['n'], b['voDurationSec'], b['startFrame'], b['durationInFrames'])
    75	    return tl
    76	
    77	
    78	if __name__ == '__main__':
    79	    main()

=== NEW FILE: episodes/ep02-eiffel-tower/scripts/gen_audio.py
     1	import os, json, sys, subprocess, urllib.request, urllib.error
     2	
     3	ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
     4	EP_DIR = 'ep02-eiffel-tower'
     5	EPN = 'ep02'  # public/<EPN> prefix
     6	EP = f'{ROOT}/episodes/{EP_DIR}'
     7	PUB = f'{ROOT}/public/{EPN}'
     8	RAW = f'{EP}/scripts/raw'
     9	for d in (RAW, f'{PUB}/vo', f'{PUB}/sfx'):
    10	    os.makedirs(d, exist_ok=True)
    11	KEY = os.environ.get('ELEVENLABS_API_KEY') or sys.exit('ELEVENLABS_API_KEY not set')  # env only; never printed
    12	VOICE = 'JBFqnCBsd6RMkjVDRZzb'  # George
    13	SETTINGS = {'stability': 0.4, 'similarity_boost': 0.75, 'style': 0.5, 'use_speaker_boost': True, 'speed': 1.05}
    14	data = json.load(open(f'{EP}/lines.json'))
    15	
    16	
    17	def post(url, body, out):
    18	    r = urllib.request.Request(url, json.dumps(body).encode(),
    19	                               {'xi-api-key': KEY, 'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
    20	    try:
    21	        data = urllib.request.urlopen(r, timeout=60).read()
    22	    except urllib.error.HTTPError as e:
    23	        print('ERR', out, e.code, e.read()[:200])
    24	        sys.exit(1)
    25	    except urllib.error.URLError as e:
    26	        print('ERR', out, 'network', e.reason)
    27	        sys.exit(1)
    28	    if not data:
    29	        print('ERR', out, 'empty response')
    30	        sys.exit(1)
    31	    tmp = out + '.tmp'
    32	    open(tmp, 'wb').write(data)
    33	    os.replace(tmp, out)
    34	
    35	
    36	def run(*a):
    37	    subprocess.run(a, check=True, capture_output=True)
    38	
    39	
    40	def ffmpeg_to(dst, *args):
    41	    """Run ffmpeg into a temp file, then rename, so a failure never leaves a partial wav."""
    42	    tmp = dst + '.tmp.wav'
    43	    try:
    44	        run('ffmpeg', '-y', *args, tmp)
    45	        os.replace(tmp, dst)
    46	    finally:
    47	        if os.path.exists(tmp):
    48	            os.remove(tmp)
    49	
    50	
    51	def trim_wav(src, dst):
    52	    af = ('silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,'
    53	          'areverse,silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,areverse')
    54	    ffmpeg_to(dst, '-i', src, '-af', af, '-ar', '48000', '-ac', '2')
    55	
    56	
    57	chars = 0
    58	for l in data['lines']:
    59	    base = f"{l['n']:02d}"
    60	    raw, wav = f'{RAW}/{base}.mp3', f'{PUB}/vo/{base}.wav'
    61	    if not os.path.exists(raw):
    62	        post(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_128',
    63	             {'text': l['tts'], 'model_id': 'eleven_v4', 'voice_settings': SETTINGS}, raw)
    64	        chars += len(l['tts'])
    65	        print('vo', base, len(l['tts']), flush=True)
    66	    if not os.path.exists(wav):
    67	        trim_wav(raw, wav)
    68	for s in data['sfx']:
    69	    raw, wav = f"{RAW}/{s['name']}.mp3", f"{PUB}/sfx/{s['name']}.wav"
    70	    if not os.path.exists(raw):
    71	        post('https://api.elevenlabs.io/v1/sound-generation',
    72	             {'text': s['prompt'], 'duration_seconds': s['duration'], 'prompt_influence': 0.5}, raw)
    73	        print('sfx', s['name'], flush=True)
    74	    if not os.path.exists(wav):
    75	        ffmpeg_to(wav, '-i', raw, '-ar', '48000', '-ac', '2')
    76	print('TTS chars this run', chars)

=== NEW FILE: episodes/ep02-eiffel-tower/scripts/test_build_timeline.py
     1	import math, os, sys, unittest
     2	sys.path.insert(0, os.path.dirname(__file__))
     3	from build_timeline import plan_beats
     4	
     5	D = [2.0, 3.0, 4.0]
     6	
     7	class T(unittest.TestCase):
     8	    def test_frames_are_contiguous(self):
     9	        b = plan_beats(D)['beats']
    10	        for prev, cur in zip(b, b[1:]):
    11	            self.assertEqual(cur['startFrame'], prev['startFrame'] + prev['durationInFrames'])
    12	        self.assertEqual(b[0]['startFrame'], 0)
    13	
    14	    def test_vo_fits_inside_beat(self):
    15	        for b in plan_beats(D)['beats']:
    16	            self.assertLessEqual(b['voStartFrame'] + math.ceil(b['voDurationSec'] * 30), b['startFrame'] + b['durationInFrames'])
    17	
    18	    def test_end_card_is_three_seconds(self):
    19	        p = plan_beats(D); e = p['endCard']; l = p['beats'][-1]
    20	        self.assertEqual(e['durationInFrames'], 90)
    21	        self.assertEqual(e['startFrame'], l['startFrame'] + l['durationInFrames'])
    22	
    23	    def test_total_frames(self):
    24	        p = plan_beats(D)
    25	        self.assertEqual(p['totalFrames'], p['endCard']['startFrame'] + 90)
    26	
    27	if __name__ == '__main__':
    28	    unittest.main()

public/ep02/sfx:
total 3736
drwxr-xr-x@ 10 chinoyoung  staff     320 Dec  7 11:58 .
drwxr-xr-x@  4 chinoyoung  staff     128 Dec  7 11:57 ..
-rw-r--r--@  1 chinoyoung  staff  230478 Dec  7 11:58 chime.wav
-rw-r--r--@  1 chinoyoung  staff  192078 Dec  7 11:57 ding.wav
-rw-r--r--@  1 chinoyoung  staff  192078 Dec  7 11:58 paper.wav
-rw-r--r--@  1 chinoyoung  staff  192078 Dec  7 11:57 slam.wav
-rw-r--r--@  1 chinoyoung  staff  115278 Dec  7 11:57 stamp.wav
-rw-r--r--@  1 chinoyoung  staff  576078 Dec  7 11:58 train.wav
-rw-r--r--@  1 chinoyoung  staff  284238 Dec  7 11:58 whistle.wav
-rw-r--r--@  1 chinoyoung  staff  115278 Dec  7 11:57 whoosh.wav

public/ep02/vo:
total 21960
drwxr-xr-x@ 13 chinoyoung  staff      416 Dec  7 11:58 .
drwxr-xr-x@  4 chinoyoung  staff      128 Dec  7 11:57 ..
-rw-r--r--@  1 chinoyoung  staff  1124582 Dec  7 11:58 01.wav
-rw-r--r--@  1 chinoyoung  staff   678926 Dec  7 11:58 02.wav
-rw-r--r--@  1 chinoyoung  staff   907442 Dec  7 11:58 03.wav
-rw-r--r--@  1 chinoyoung  staff  1067362 Dec  7 11:58 04.wav
-rw-r--r--@  1 chinoyoung  staff  1313574 Dec  7 11:58 05.wav
-rw-r--r--@  1 chinoyoung  staff  1066622 Dec  7 11:58 06.wav
-rw-r--r--@  1 chinoyoung  staff  1216598 Dec  7 11:58 07.wav
-rw-r--r--@  1 chinoyoung  staff  1134322 Dec  7 11:58 08.wav
-rw-r--r--@  1 chinoyoung  staff   563142 Dec  7 11:58 09.wav
-rw-r--r--@  1 chinoyoung  staff  1358298 Dec  7 11:58 10.wav
-rw-r--r--@  1 chinoyoung  staff   793494 Dec  7 11:58 11.wav
=== diff vs Ep1 scripts
--- episodes/ep01-emu-war/scripts/gen_audio.py	2026-12-07 10:39:47
+++ episodes/ep02-eiffel-tower/scripts/gen_audio.py	2026-12-07 11:58:04
@@ -1,8 +1,10 @@
 import os, json, sys, subprocess, urllib.request, urllib.error
 
 ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
-EP = f'{ROOT}/episodes/ep01-emu-war'
-PUB = f'{ROOT}/public/ep01'
+EP_DIR = 'ep02-eiffel-tower'
+EPN = 'ep02'  # public/<EPN> prefix
+EP = f'{ROOT}/episodes/{EP_DIR}'
+PUB = f'{ROOT}/public/{EPN}'
 RAW = f'{EP}/scripts/raw'
 for d in (RAW, f'{PUB}/vo', f'{PUB}/sfx'):
     os.makedirs(d, exist_ok=True)
--- episodes/ep01-emu-war/scripts/build_timeline.py	2026-12-07 10:39:47
+++ episodes/ep02-eiffel-tower/scripts/build_timeline.py	2026-12-07 11:57:59
@@ -1,7 +1,9 @@
 import json, math, os, subprocess
 
 ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
-EP = f'{ROOT}/episodes/ep01-emu-war'
+EP_DIR = 'ep02-eiffel-tower'
+EPN = 'ep02'  # public/<EPN> prefix
+EP = f'{ROOT}/episodes/{EP_DIR}'
 PUB = f'{ROOT}/public'
 FPS = 30
 
@@ -34,14 +36,16 @@
     b = {x['n']: x for x in tl['beats']}
     f = lambda n, off: b[n]['startFrame'] + off
     vend = lambda n: b[n]['voStartFrame'] + math.ceil(b[n]['voDurationSec'] * FPS)
-    s = lambda name, at: {'file': f'ep01/sfx/{name}.wav', 'atFrame': int(at)}
+    s = lambda name, at: {'file': f'{EPN}/sfx/{name}.wav', 'atFrame': int(at)}
     b[1]['sfx'] = [s('slam', f(1, 0) + 2)]
     b[2]['sfx'] = [s('stamp', f(2, 12))]
-    b[3]['sfx'] = [s('crowd', f(3, 20))]
-    b[5]['sfx'] = [s('whoosh', f(5, 15)), s('crowd', f(5, 25))]
-    b[6]['sfx'] = [s('truck', f(6, 0)), s('rattle', f(6, 0) + math.floor(b[6]['durationInFrames'] * 0.55))]
-    dur9 = b[9]['durationInFrames']
-    b[9]['sfx'] = [s('stamp', f(9, round(dur9 * k))) for k in (0.25, 0.5, 0.75)]
+    b[3]['sfx'] = [s('paper', f(3, 6))]
+    b[4]['sfx'] = [s('stamp', f(4, round(b[4]['durationInFrames'] * 0.3)))]
+    b[5]['sfx'] = [s('stamp', f(5, round(b[5]['durationInFrames'] * 0.5)))]
+    b[8]['sfx'] = [s('chime', f(8, round(b[8]['durationInFrames'] * 0.3))),
+                   s('train', f(8, round(b[8]['durationInFrames'] * 0.5)))]
+    b[10]['sfx'] = [s('whistle', f(10, round(b[10]['durationInFrames'] * 0.5))),
+                    s('whoosh', f(10, round(b[10]['durationInFrames'] * 0.8)))]
     tl['endCard']['sfx'] = [s('ding', tl['endCard']['startFrame'] + 6)]
     return tl
 
@@ -53,11 +57,11 @@
 
 def main(gap=0.35):
     lines = json.load(open(f'{EP}/lines.json'))['lines']
-    durs = [probe(f"ep01/vo/{l['n']:02d}.wav") for l in lines]
+    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
     tl = place_sfx(plan_beats(durs, gap=gap))
     for bt, l in zip(tl['beats'], lines):
         bt['caption'] = l['caption']
-        bt['vo'] = f"ep01/vo/{l['n']:02d}.wav"
+        bt['vo'] = f"{EPN}/vo/{l['n']:02d}.wav"
     order = ['n', 'caption', 'vo', 'voDurationSec', 'startFrame', 'durationInFrames', 'voStartFrame', 'sfx']
     tl['beats'] = [{k: b[k] for k in order} for b in tl['beats']]
     all_sfx = [x for b in tl['beats'] for x in b['sfx']] + tl['endCard'].get('sfx', [])
