# Review package Task 3 (new files; no git)

=== NEW FILE: episodes/ep01-emu-war/SCRIPT.md
     1	# Ep 1: The Great Emu War
     2	
     3	| # | Caption | TTS text | Visual |
     4	|---|---|---|---|
     5	| 1 | In 1932, Australia went to war… against birds. | In nineteen thirty-two, Australia went to war... against birds. | Hook. The title card slams in: ribbon "THE ARMY LOST A WAR..." and giant "TO BIRDS", sunburst behind, one emu silhouette crossing. |
     6	| 2 | After World War One, veterans were given farmland in Western Australia to grow wheat. | (same) | Tag "1932 · WESTERN AUSTRALIA" stamps in. A farmer veteran in a slouch hat stands proudly by golden wheat rows under a big sun. |
     7	| 3 | Then twenty thousand emus showed up. And ate it. | (same) | A horizon line fills with emus marching in. A cut to emus munching, wheat stalks vanishing, a smug emu chewing. |
     8	| 4 | So the farmers called the army. The army sent… two soldiers. Two machine guns. And ten thousand bullets. | (same) | Major in front of a sunburst, saluting. Items pop in one by one in a row, poster-style: soldier, soldier, gun, gun, an ammo crate labelled "10,000". |
     9	| 5 | Every time they got close, the emus split into tiny groups and ran in every direction. | (same) | Top-down map-like field. One big emu flock bursts into many small groups racing outward with speed lines. A soldier spins in confusion. |
    10	| 6 | So they put a gun on a truck. The emus could run fifty kilometres an hour, over bumpy fields. The truck… could not. | So they put a gun on a truck. The emus could run fifty kilometres an hour, over bumpy fields. The truck... could not. | The approved test-frame composition, animated. The truck bounces, the gunner flails, and emus stream past it in a diagonal and leave it in dust. |
    11	| 7 | The commander said the birds could face machine guns like tanks. | (same) | A poster panel: an emu drawn heroically like a WWI tank recruitment poster, with the caption plate "LIKE TANKS". |
    12	| 8 | After about a month, the army packed up and went home. | (same) | Truck driving away to the left, small, with soldiers slumped. Calendar pages flip in a corner panel. |
    13	| 9 | Farmers asked for help again. Several times. The army said no. | (same) | Three telegram slips stamp in one after another, each stamped "DENIED" in brick red. |
    14	| 10 | The emus? Still there. Undefeated. | (same) | A hero emu on a hilltop at sunset with the sunburst behind and a smug half-lidded look, other emus around. |
    15	| — | (end card) | — | 3 s end card: "WEIRD HISTORY" in Anton over the sunburst, "Follow Got Everything Covered" in Oswald. No voice. |
    16	
    17	## Sound effects
    18	
    19	| Name | Prompt | Duration | Where |
    20	|---|---|---|---|
    21	| `slam` | "deep cinematic drum slam hit" | 1.0 s | title cards, beat 1 |
    22	| `stamp` | "rubber stamp thump on paper" | 0.6 s | date tag (beat 2), DENIED stamps (beat 9) |
    23	| `crowd` | "many large birds running, thumping feet, low drumming boom" | 3.0 s | beats 3 and 5 |
    24	| `truck` | "old 1930s truck engine sputtering over bumpy ground" | 4.0 s | beat 6 |
    25	| `rattle` | "distant comedic machine gun rattle that sputters out" | 1.5 s | beat 6 |
    26	| `whoosh` | "quick cartoon whoosh" | 0.6 s | scattering, beat 5 |
    27	| `ding` | "single bright bell ding" | 1.0 s | end card |
    28	
    29	No music in Ep 1.

=== NEW FILE: episodes/ep01-emu-war/lines.json
     1	{
     2	  "lines": [
     3	    {
     4	      "n": 1,
     5	      "caption": "In 1932, Australia went to war… against birds.",
     6	      "tts": "In nineteen thirty-two, Australia went to war... against birds.",
     7	      "visual": "Hook. The title card slams in: ribbon \"THE ARMY LOST A WAR...\" and giant \"TO BIRDS\", sunburst behind, one emu silhouette crossing."
     8	    },
     9	    {
    10	      "n": 2,
    11	      "caption": "After World War One, veterans were given farmland in Western Australia to grow wheat.",
    12	      "tts": "After World War One, veterans were given farmland in Western Australia to grow wheat.",
    13	      "visual": "Tag \"1932 · WESTERN AUSTRALIA\" stamps in. A farmer veteran in a slouch hat stands proudly by golden wheat rows under a big sun."
    14	    },
    15	    {
    16	      "n": 3,
    17	      "caption": "Then twenty thousand emus showed up. And ate it.",
    18	      "tts": "Then twenty thousand emus showed up. And ate it.",
    19	      "visual": "A horizon line fills with emus marching in. A cut to emus munching, wheat stalks vanishing, a smug emu chewing."
    20	    },
    21	    {
    22	      "n": 4,
    23	      "caption": "So the farmers called the army. The army sent… two soldiers. Two machine guns. And ten thousand bullets.",
    24	      "tts": "So the farmers called the army. The army sent… two soldiers. Two machine guns. And ten thousand bullets.",
    25	      "visual": "Major in front of a sunburst, saluting. Items pop in one by one in a row, poster-style: soldier, soldier, gun, gun, an ammo crate labelled \"10,000\"."
    26	    },
    27	    {
    28	      "n": 5,
    29	      "caption": "Every time they got close, the emus split into tiny groups and ran in every direction.",
    30	      "tts": "Every time they got close, the emus split into tiny groups and ran in every direction.",
    31	      "visual": "Top-down map-like field. One big emu flock bursts into many small groups racing outward with speed lines. A soldier spins in confusion."
    32	    },
    33	    {
    34	      "n": 6,
    35	      "caption": "So they put a gun on a truck. The emus could run fifty kilometres an hour, over bumpy fields. The truck… could not.",
    36	      "tts": "So they put a gun on a truck. The emus could run fifty kilometres an hour, over bumpy fields. The truck... could not.",
    37	      "visual": "The approved test-frame composition, animated. The truck bounces, the gunner flails, and emus stream past it in a diagonal and leave it in dust."
    38	    },
    39	    {
    40	      "n": 7,
    41	      "caption": "The commander said the birds could face machine guns like tanks.",
    42	      "tts": "The commander said the birds could face machine guns like tanks.",
    43	      "visual": "A poster panel: an emu drawn heroically like a WWI tank recruitment poster, with the caption plate \"LIKE TANKS\"."
    44	    },
    45	    {
    46	      "n": 8,
    47	      "caption": "After about a month, the army packed up and went home.",
    48	      "tts": "After about a month, the army packed up and went home.",
    49	      "visual": "Truck driving away to the left, small, with soldiers slumped. Calendar pages flip in a corner panel."
    50	    },
    51	    {
    52	      "n": 9,
    53	      "caption": "Farmers asked for help again. Several times. The army said no.",
    54	      "tts": "Farmers asked for help again. Several times. The army said no.",
    55	      "visual": "Three telegram slips stamp in one after another, each stamped \"DENIED\" in brick red."
    56	    },
    57	    {
    58	      "n": 10,
    59	      "caption": "The emus? Still there. Undefeated.",
    60	      "tts": "The emus? Still there. Undefeated.",
    61	      "visual": "A hero emu on a hilltop at sunset with the sunburst behind and a smug half-lidded look, other emus around."
    62	    }
    63	  ],
    64	  "sfx": [
    65	    {
    66	      "name": "slam",
    67	      "prompt": "deep cinematic drum slam hit",
    68	      "duration": 1.0
    69	    },
    70	    {
    71	      "name": "stamp",
    72	      "prompt": "rubber stamp thump on paper",
    73	      "duration": 0.6
    74	    },
    75	    {
    76	      "name": "crowd",
    77	      "prompt": "many large birds running, thumping feet, low drumming boom",
    78	      "duration": 3.0
    79	    },
    80	    {
    81	      "name": "truck",
    82	      "prompt": "old 1930s truck engine sputtering over bumpy ground",
    83	      "duration": 4.0
    84	    },
    85	    {
    86	      "name": "rattle",
    87	      "prompt": "distant comedic machine gun rattle that sputters out",
    88	      "duration": 1.5
    89	    },
    90	    {
    91	      "name": "whoosh",
    92	      "prompt": "quick cartoon whoosh",
    93	      "duration": 0.6
    94	    },
    95	    {
    96	      "name": "ding",
    97	      "prompt": "single bright bell ding",
    98	      "duration": 1.0
    99	    }
   100	  ]
   101	}
=== NEW FILE: episodes/ep01-emu-war/timeline.json
     1	{
     2	  "fps": 30,
     3	  "width": 1080,
     4	  "height": 1920,
     5	  "totalFrames": 1819,
     6	  "beats": [
     7	    {
     8	      "n": 1,
     9	      "caption": "In 1932, Australia went to war… against birds.",
    10	      "vo": "ep01/vo/01.wav",
    11	      "voDurationSec": 4.946,
    12	      "startFrame": 0,
    13	      "durationInFrames": 168,
    14	      "voStartFrame": 9,
    15	      "sfx": [
    16	        {
    17	          "file": "ep01/sfx/slam.wav",
    18	          "atFrame": 2
    19	        }
    20	      ]
    21	    },
    22	    {
    23	      "n": 2,
    24	      "caption": "After World War One, veterans were given farmland in Western Australia to grow wheat.",
    25	      "vo": "ep01/vo/02.wav",
    26	      "voDurationSec": 5.44,
    27	      "startFrame": 168,
    28	      "durationInFrames": 174,
    29	      "voStartFrame": 168,
    30	      "sfx": [
    31	        {
    32	          "file": "ep01/sfx/stamp.wav",
    33	          "atFrame": 180
    34	        }
    35	      ]
    36	    },
    37	    {
    38	      "n": 3,
    39	      "caption": "Then twenty thousand emus showed up. And ate it.",
    40	      "vo": "ep01/vo/03.wav",
    41	      "voDurationSec": 4.01,
    42	      "startFrame": 342,
    43	      "durationInFrames": 131,
    44	      "voStartFrame": 342,
    45	      "sfx": [
    46	        {
    47	          "file": "ep01/sfx/crowd.wav",
    48	          "atFrame": 362
    49	        }
    50	      ]
    51	    },
    52	    {
    53	      "n": 4,
    54	      "caption": "So the farmers called the army. The army sent… two soldiers. Two machine guns. And ten thousand bullets.",
    55	      "vo": "ep01/vo/04.wav",
    56	      "voDurationSec": 8.585,
    57	      "startFrame": 473,
    58	      "durationInFrames": 269,
    59	      "voStartFrame": 473,
    60	      "sfx": []
    61	    },
    62	    {
    63	      "n": 5,
    64	      "caption": "Every time they got close, the emus split into tiny groups and ran in every direction.",
    65	      "vo": "ep01/vo/05.wav",
    66	      "voDurationSec": 5.61,
    67	      "startFrame": 742,
    68	      "durationInFrames": 179,
    69	      "voStartFrame": 742,
    70	      "sfx": [
    71	        {
    72	          "file": "ep01/sfx/whoosh.wav",
    73	          "atFrame": 757
    74	        },
    75	        {
    76	          "file": "ep01/sfx/crowd.wav",
    77	          "atFrame": 767
    78	        }
    79	      ]
    80	    },
    81	    {
    82	      "n": 6,
    83	      "caption": "So they put a gun on a truck. The emus could run fifty kilometres an hour, over bumpy fields. The truck… could not.",
    84	      "vo": "ep01/vo/06.wav",
    85	      "voDurationSec": 8.96,
    86	      "startFrame": 921,
    87	      "durationInFrames": 280,
    88	      "voStartFrame": 921,
    89	      "sfx": [
    90	        {
    91	          "file": "ep01/sfx/truck.wav",
    92	          "atFrame": 921
    93	        },
    94	        {
    95	          "file": "ep01/sfx/rattle.wav",
    96	          "atFrame": 1075
    97	        }
    98	      ]
    99	    },
   100	    {
   101	      "n": 7,
   102	      "caption": "The commander said the birds could face machine guns like tanks.",
   103	      "vo": "ep01/vo/07.wav",
   104	      "voDurationSec": 3.742,
   105	      "startFrame": 1201,
   106	      "durationInFrames": 123,
   107	      "voStartFrame": 1201,
   108	      "sfx": []
   109	    },
   110	    {
   111	      "n": 8,
   112	      "caption": "After about a month, the army packed up and went home.",
   113	      "vo": "ep01/vo/08.wav",
   114	      "voDurationSec": 3.537,
   115	      "startFrame": 1324,
   116	      "durationInFrames": 117,
   117	      "voStartFrame": 1324,
   118	      "sfx": []
   119	    },
   120	    {
   121	      "n": 9,
   122	      "caption": "Farmers asked for help again. Several times. The army said no.",
   123	      "vo": "ep01/vo/09.wav",
   124	      "voDurationSec": 5.09,
   125	      "startFrame": 1441,
   126	      "durationInFrames": 164,
   127	      "voStartFrame": 1441,
   128	      "sfx": [
   129	        {
   130	          "file": "ep01/sfx/stamp.wav",
   131	          "atFrame": 1482
   132	        },
   133	        {
   134	          "file": "ep01/sfx/stamp.wav",
   135	          "atFrame": 1523
   136	        },
   137	        {
   138	          "file": "ep01/sfx/stamp.wav",
   139	          "atFrame": 1564
   140	        }
   141	      ]
   142	    },
   143	    {
   144	      "n": 10,
   145	      "caption": "The emus? Still there. Undefeated.",
   146	      "vo": "ep01/vo/10.wav",
   147	      "voDurationSec": 3.376,
   148	      "startFrame": 1605,
   149	      "durationInFrames": 124,
   150	      "voStartFrame": 1605,
   151	      "sfx": []
   152	    }
   153	  ],
   154	  "endCard": {
   155	    "startFrame": 1729,
   156	    "durationInFrames": 90,
   157	    "sfx": [
   158	      {
   159	        "file": "ep01/sfx/ding.wav",
   160	        "atFrame": 1735
   161	      }
   162	    ]
   163	  }
   164	}
=== NEW FILE: episodes/ep01-emu-war/audio-report.md
     1	# Ep01 audio report
     2	
     3	Total: 1819 frames = 60.63 s at 30 fps (gap 0.35, lead-in 0.3 s on beat 1, tail 0.4 s on beat 10, end card 3 s).
     4	TTS characters used: 717. Voice George (JBFqnCBsd6RMkjVDRZzb), eleven_v4, stability 0.4 / similarity 0.75 / style 0.5 / speaker boost / speed 1.05.
     5	
     6	| Beat | Words (TTS) | VO sec | startFrame | duration | voStartFrame | SFX@absolute frame |
     7	|---|---|---|---|---|---|---|
     8	| 1 | 9 | 4.946 | 0 | 168 | 9 | slam@2 |
     9	| 2 | 14 | 5.44 | 168 | 174 | 168 | stamp@180 |
    10	| 3 | 9 | 4.01 | 342 | 131 | 342 | crowd@362 |
    11	| 4 | 18 | 8.585 | 473 | 269 | 473 |  |
    12	| 5 | 16 | 5.61 | 742 | 179 | 742 | whoosh@757, crowd@767 |
    13	| 6 | 23 | 8.96 | 921 | 280 | 921 | truck@921, rattle@1075 |
    14	| 7 | 11 | 3.742 | 1201 | 123 | 1201 |  |
    15	| 8 | 11 | 3.537 | 1324 | 117 | 1324 |  |
    16	| 9 | 11 | 5.09 | 1441 | 164 | 1441 | stamp@1482, stamp@1523, stamp@1564 |
    17	| 10 | 5 | 3.376 | 1605 | 124 | 1605 |  |
    18	| end | - | - | 1729 | 90 | - | ding@1735 |
    19	
    20	## SFX placement choices
    21	- slam: beat 1 start +2 frames (title slam).
    22	- stamp: beat 2 at +12 frames (tag stamp-in, shortly after the beat opens); beat 9 at 25%, 50%, 75% of the beat (three DENIED stamps, evenly spaced).
    23	- crowd: beat 3 at +20; beat 5 at +25 (just after whoosh).
    24	- whoosh: beat 5 at +15 (scatter).
    25	- truck: beat 6 at +0 (runs full 4 s); rattle at 55% of beat 6 (around "The truck... could not").
    26	- ding: end card start +6.
    27	
    28	## Transcript vs duration check
    29	- Beat 1: 9 words, 0.55 s/word. Normal.
    30	- Beat 2: 14 words, 0.39 s/word. Normal.
    31	- Beat 3: 9 words, 0.45 s/word. Normal.
    32	- Beat 4: 18 words, 0.48 s/word. Slowest read (dramatic pauses around the ellipses and list), plausible.
    33	- Beat 5: 16 words, 0.35 s/word. Normal.
    34	- Beat 6: 23 words, 0.39 s/word. Normal.
    35	- Beat 7: 11 words, 0.34 s/word. Normal.
    36	- Beat 8: 11 words, 0.32 s/word. Normal.
    37	- Beat 9: 11 words, 0.46 s/word. Normal.
    38	- Beat 10: 5 words, 0.68 s/word. Normal.
    39	No clip is wildly off for its word count (0.32-0.68 s/word; slowest are beats 1 and 10, short dramatic lines with ellipsis/pauses); no regeneration performed.

=== NEW FILE: episodes/ep01-emu-war/scripts/build_timeline.py
     1	import json, math, os, subprocess
     2	
     3	ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
     4	EP = f'{ROOT}/episodes/ep01-emu-war'
     5	PUB = f'{ROOT}/public'
     6	FPS = 30
     7	
     8	
     9	def plan_beats(vo_durations, fps=30, lead_in=0.3, gap=0.35, tail=0.4, end_card=3.0):
    10	    beats = []
    11	    f0 = 0
    12	    last = len(vo_durations) - 1
    13	    for i, d in enumerate(vo_durations):
    14	        lead = lead_in if i == 0 else 0.0
    15	        sec = lead + d + gap + (tail if i == last else 0.0)
    16	        dur = math.ceil(sec * fps)
    17	        beats.append({
    18	            'n': i + 1,
    19	            'voDurationSec': round(d, 3),
    20	            'startFrame': f0,
    21	            'durationInFrames': dur,
    22	            'voStartFrame': f0 + round(lead * fps),
    23	            'sfx': [],
    24	        })
    25	        f0 += dur
    26	    ec = round(end_card * fps)
    27	    return {'fps': fps, 'width': 1080, 'height': 1920,
    28	            'totalFrames': f0 + ec, 'beats': beats,
    29	            'endCard': {'startFrame': f0, 'durationInFrames': ec}}
    30	
    31	
    32	def place_sfx(tl):
    33	    """SFX atFrame values are absolute composition frames. Choices documented in audio-report.md."""
    34	    b = {x['n']: x for x in tl['beats']}
    35	    f = lambda n, off: b[n]['startFrame'] + off
    36	    vend = lambda n: b[n]['voStartFrame'] + math.ceil(b[n]['voDurationSec'] * FPS)
    37	    s = lambda name, at: {'file': f'ep01/sfx/{name}.wav', 'atFrame': int(at)}
    38	    b[1]['sfx'] = [s('slam', f(1, 0) + 2)]
    39	    b[2]['sfx'] = [s('stamp', f(2, 12))]
    40	    b[3]['sfx'] = [s('crowd', f(3, 20))]
    41	    b[5]['sfx'] = [s('whoosh', f(5, 15)), s('crowd', f(5, 25))]
    42	    b[6]['sfx'] = [s('truck', f(6, 0)), s('rattle', f(6, 0) + math.floor(b[6]['durationInFrames'] * 0.55))]
    43	    dur9 = b[9]['durationInFrames']
    44	    b[9]['sfx'] = [s('stamp', f(9, round(dur9 * k))) for k in (0.25, 0.5, 0.75)]
    45	    tl['endCard']['sfx'] = [s('ding', tl['endCard']['startFrame'] + 6)]
    46	    return tl
    47	
    48	
    49	def probe(rel):
    50	    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
    51	                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())
    52	
    53	
    54	def main(gap=0.35):
    55	    lines = json.load(open(f'{EP}/lines.json'))['lines']
    56	    durs = [probe(f"ep01/vo/{l['n']:02d}.wav") for l in lines]
    57	    tl = place_sfx(plan_beats(durs, gap=gap))
    58	    for bt, l in zip(tl['beats'], lines):
    59	        bt['caption'] = l['caption']
    60	        bt['vo'] = f"ep01/vo/{l['n']:02d}.wav"
    61	    order = ['n', 'caption', 'vo', 'voDurationSec', 'startFrame', 'durationInFrames', 'voStartFrame', 'sfx']
    62	    tl['beats'] = [{k: b[k] for k in order} for b in tl['beats']]
    63	    for b in tl['beats']:
    64	        for x in b['sfx']:
    65	            assert probe(x['file']) > 0
    66	    json.dump(tl, open(f'{EP}/timeline.json', 'w'), indent=2, ensure_ascii=False)
    67	    print('totalFrames', tl['totalFrames'], 'sec', round(tl['totalFrames'] / FPS, 2))
    68	    for b in tl['beats']:
    69	        print(b['n'], b['voDurationSec'], b['startFrame'], b['durationInFrames'])
    70	    return tl
    71	
    72	
    73	if __name__ == '__main__':
    74	    main()

=== NEW FILE: episodes/ep01-emu-war/scripts/gen_audio.py
     1	import os, json, sys, subprocess, urllib.request, urllib.error
     2	
     3	ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
     4	EP = f'{ROOT}/episodes/ep01-emu-war'
     5	PUB = f'{ROOT}/public/ep01'
     6	RAW = f'{EP}/scripts/raw'
     7	for d in (RAW, f'{PUB}/vo', f'{PUB}/sfx'):
     8	    os.makedirs(d, exist_ok=True)
     9	KEY = os.environ['ELEVENLABS_API_KEY']  # env only; never printed
    10	VOICE = 'JBFqnCBsd6RMkjVDRZzb'  # George
    11	SETTINGS = {'stability': 0.4, 'similarity_boost': 0.75, 'style': 0.5, 'use_speaker_boost': True, 'speed': 1.05}
    12	data = json.load(open(f'{EP}/lines.json'))
    13	
    14	
    15	def post(url, body, out):
    16	    r = urllib.request.Request(url, json.dumps(body).encode(),
    17	                               {'xi-api-key': KEY, 'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
    18	    try:
    19	        open(out, 'wb').write(urllib.request.urlopen(r).read())
    20	    except urllib.error.HTTPError as e:
    21	        print('ERR', out, e.code, e.read()[:200])
    22	        sys.exit(1)
    23	
    24	
    25	def run(*a):
    26	    subprocess.run(a, check=True, capture_output=True)
    27	
    28	
    29	def trim_wav(src, dst):
    30	    af = ('silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,'
    31	          'areverse,silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,areverse')
    32	    run('ffmpeg', '-y', '-i', src, '-af', af, '-ar', '48000', '-ac', '2', dst)
    33	
    34	
    35	chars = 0
    36	for l in data['lines']:
    37	    base = f"{l['n']:02d}"
    38	    raw, wav = f'{RAW}/{base}.mp3', f'{PUB}/vo/{base}.wav'
    39	    if not os.path.exists(raw):
    40	        post(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_128',
    41	             {'text': l['tts'], 'model_id': 'eleven_v4', 'voice_settings': SETTINGS}, raw)
    42	        chars += len(l['tts'])
    43	        print('vo', base, len(l['tts']), flush=True)
    44	    if not os.path.exists(wav):
    45	        trim_wav(raw, wav)
    46	for s in data['sfx']:
    47	    raw, wav = f"{RAW}/{s['name']}.mp3", f"{PUB}/sfx/{s['name']}.wav"
    48	    if not os.path.exists(raw):
    49	        post('https://api.elevenlabs.io/v1/sound-generation',
    50	             {'text': s['prompt'], 'duration_seconds': s['duration'], 'prompt_influence': 0.5}, raw)
    51	        print('sfx', s['name'], flush=True)
    52	    if not os.path.exists(wav):
    53	        run('ffmpeg', '-y', '-i', raw, '-ar', '48000', '-ac', '2', wav)
    54	print('TTS chars this run', chars)

=== NEW FILE: episodes/ep01-emu-war/scripts/test_build_timeline.py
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

=== public/ep01 listing
public/ep01/sfx:
total 4408
drwxr-xr-x@ 9 chinoyoung  staff     288 Dec  7 10:37 .
drwxr-xr-x@ 4 chinoyoung  staff     128 Dec  7 10:36 ..
-rw-r--r--@ 1 chinoyoung  staff  576078 Dec  7 10:37 crowd.wav
-rw-r--r--@ 1 chinoyoung  staff  192078 Dec  7 10:37 ding.wav
-rw-r--r--@ 1 chinoyoung  staff  284238 Dec  7 10:37 rattle.wav
-rw-r--r--@ 1 chinoyoung  staff  192078 Dec  7 10:37 slam.wav
-rw-r--r--@ 1 chinoyoung  staff  115278 Dec  7 10:37 stamp.wav
-rw-r--r--@ 1 chinoyoung  staff  768078 Dec  7 10:37 truck.wav
-rw-r--r--@ 1 chinoyoung  staff  115278 Dec  7 10:37 whoosh.wav

public/ep01/vo:
total 20024
drwxr-xr-x@ 12 chinoyoung  staff      384 Dec  7 10:37 .
drwxr-xr-x@  4 chinoyoung  staff      128 Dec  7 10:36 ..
-rw-r--r--@  1 chinoyoung  staff   949710 Dec  7 10:37 01.wav
-rw-r--r--@  1 chinoyoung  staff  1044570 Dec  7 10:37 02.wav
-rw-r--r--@  1 chinoyoung  staff   769946 Dec  7 10:37 03.wav
-rw-r--r--@  1 chinoyoung  staff  1648494 Dec  7 10:37 04.wav
-rw-r--r--@  1 chinoyoung  staff  1077170 Dec  7 10:37 05.wav
-rw-r--r--@  1 chinoyoung  staff  1720410 Dec  7 10:37 06.wav
-rw-r--r--@  1 chinoyoung  staff   718510 Dec  7 10:37 07.wav
-rw-r--r--@  1 chinoyoung  staff   679150 Dec  7 10:37 08.wav
-rw-r--r--@  1 chinoyoung  staff   977442 Dec  7 10:37 09.wav
-rw-r--r--@  1 chinoyoung  staff   648342 Dec  7 10:37 10.wav
diff --color -ru docs/superpowers/sdd/snap/base3/src/CastSheet.tsx src/CastSheet.tsx
--- docs/superpowers/sdd/snap/base3/src/CastSheet.tsx	2026-12-07 10:36:22
+++ src/CastSheet.tsx	2026-12-07 10:37:39
@@ -57,7 +57,7 @@
         <Ground x0={50} x1={1030} y={500} />
         {EMUS.map(([pose, ex], i) => (
           <g key={pose}>
-            <Emu x={col(i, 5) - (pose === "peck" ? 50 : 0)} y={500} scale={HERO_EMU} facing="right" pose={pose} expression={ex} cycle={0.15} />
+            <Emu x={col(i, 5) - (pose === "peck" ? 60 : 0)} y={500} scale={HERO_EMU} facing="right" pose={pose} expression={ex} cycle={0.15} />
             <Label x={col(i, 5)} y={536}>{`${pose.toUpperCase()} · ${ex}`}</Label>
           </g>
         ))}
diff --color -ru docs/superpowers/sdd/snap/base3/src/kit/figures/Emu.tsx src/kit/figures/Emu.tsx
--- docs/superpowers/sdd/snap/base3/src/kit/figures/Emu.tsx	2026-12-07 10:36:22
+++ src/kit/figures/Emu.tsx	2026-12-07 10:37:39
@@ -30,7 +30,7 @@
 const legJoint = (hip: Pt, foot: Pt): Pt => {
   const dx = foot[0] - hip[0];
   const dy = foot[1] - hip[1];
-  let d = Math.hypot(dx, dy);
+  let d = Math.max(Math.hypot(dx, dy), 1e-3);
   const max = L1 + L2 - 0.5;
   const ux = dx / d;
   const uy = dy / d;
@@ -92,7 +92,7 @@
         tilt: 38,
         near: { p: [14, 0], toe: 0 },
         far: { p: [-40, 0], toe: 0 },
-        head: [128, -38 + dip],
+        head: [124, -64 + dip], // beak tip stays just above the ground
         headRot: 62,
         c1: [34, 4],
         c2: [-2, -56],
@@ -178,8 +178,9 @@
 const HEAD =
   "M15,-10 C8,-19 -6,-21 -14,-16 L-12,-25 L-19,-17 L-24,-24 L-24,-12 C-27,-4 -24,8 -14,13 C-4,17 8,14 15,9Z";
 
-const Head: React.FC<{ expression: EmuExpression; w: number; off: number; cycle: number; lod: boolean }> = ({
+const Head: React.FC<{ expression: EmuExpression; w: number; off: number; cycle: number; lod: boolean; stalk: boolean }> = ({
   expression,
+  stalk,
   w,
   off,
   cycle,
@@ -194,11 +195,25 @@
       <g transform={`rotate(${open} 12 2)`}>
         <Plate d="M10,1 L38,1 Q30,7 12,9Z" fill={ink.paper} ht="ht-navy" htOpacity={0.9} w={w * 1.2} off={off} />
       </g>
-      {expression === "chewing" && (
-        <g transform={`rotate(${open * 0.5} 12 2)`}>
-          <path d="M18,3 L60,-14" stroke={ink.outline} strokeWidth={w * 1.2 + 5} strokeLinecap="round" />
-          <path d="M18,3 L60,-14" stroke={ink.mustard} strokeWidth={5} strokeLinecap="round" />
-          <Plate d="M52,-12 L64,-26 L70,-16 Z" fill={ink.mustard} w={w * 1.1} off={off * 0.5} />
+      {stalk && (
+        // a short curved wheat wisp poking out of the side of the beak, bending away from the ground
+        <g transform={`rotate(${open * 0.4} 12 2)`}>
+          <path d="M24,3 Q34,-4 36,-20" stroke={ink.outline} strokeWidth={w * 1.2 + 4} fill="none" strokeLinecap="round" />
+          <path d="M24,3 Q34,-4 36,-20" stroke={ink.mustard} strokeWidth={4} fill="none" strokeLinecap="round" />
+          {[
+            [36, -22, -10],
+            [31, -16, -40],
+            [39, -14, 30],
+          ].map(([gx, gy, ga], i) => (
+            <path
+              key={i}
+              d={ell(gx, gy, 3.2, 5.2)}
+              transform={`rotate(${ga} ${gx} ${gy})`}
+              fill={ink.mustard}
+              stroke={ink.outline}
+              strokeWidth={w * 1.1}
+            />
+          ))}
         </g>
       )}
       <Plate d={HEAD} fill={ink.khaki} ht="ht-navy" htOpacity={0.95} w={w * 1.6} off={off} />
@@ -422,7 +437,14 @@
       <g
         transform={`translate(${fmt(sp.head[0])},${fmt(sp.head[1])}) rotate(${sp.headRot}) scale(${sp.headBack ? -HEAD_S : HEAD_S},${HEAD_S})`}
       >
-        <Head expression={expression} w={(w * 0.55) / HEAD_S} off={off / HEAD_S} cycle={cycle} lod={lod} />
+        <Head
+          expression={expression}
+          w={(w * 0.55) / HEAD_S}
+          off={off / HEAD_S}
+          cycle={cycle}
+          lod={lod}
+          stalk={expression === "chewing" && pose === "peck"}
+        />
       </g>
       {expression === "alert" && (
         <g transform={`translate(${fmt(sp.head[0])},${fmt(sp.head[1] - 50)})`}>
diff --color -ru docs/superpowers/sdd/snap/base3/src/kit/figures/Soldier.tsx src/kit/figures/Soldier.tsx
--- docs/superpowers/sdd/snap/base3/src/kit/figures/Soldier.tsx	2026-12-07 10:36:22
+++ src/kit/figures/Soldier.tsx	2026-12-07 10:37:29
@@ -266,8 +266,7 @@
       const py = ky + (ay - ky) * t;
       return `M${fmt(px - 10)},${fmt(py + 4)} L${fmt(px + 10)},${fmt(py - 4)}`;
     });
-    const toe = facing === "left" ? -1 : 1;
-    const boot = `M${fx - 14},${fy - 20} L${fx + 12},${fy - 20} Q${fx + 14 + toe * side * 4 + side * 8},${fy - 12} ${fx + side * 22},${fy - 6} L${fx + side * 22},${fy} L${fx - side * 16},${fy} Z`;
+    const boot = `M${fx - 14},${fy - 20} L${fx + 12},${fy - 20} Q${fx + 14 + side * 12},${fy - 12} ${fx + side * 22},${fy - 6} L${fx + side * 22},${fy} L${fx - side * 16},${fy} Z`;
     return (
       <g key={key}>
         <Limb d={putt} width={24} color={ink.khaki} w={w} off={off} />
diff --color -ru docs/superpowers/sdd/snap/base3/src/kit/figures/Truck.tsx src/kit/figures/Truck.tsx
--- docs/superpowers/sdd/snap/base3/src/kit/figures/Truck.tsx	2026-12-07 10:36:22
+++ src/kit/figures/Truck.tsx	2026-12-07 10:37:39
@@ -16,6 +16,8 @@
   bounce?: number;
   /** Lewis gun on a tripod in the bed, aimed back over the tailgate. */
   withGun?: boolean;
+  /** 0..1 = one full wheel rotation (seamless at 1), independent of bounce. Animate as (frame / N) % 1. */
+  wheelPhase?: number;
   /**
    * Optional figures standing in the bed (e.g. a gunner), drawn behind the gun and the bed's side
    * panel. Coordinates are truck-local, drawn as if facing right: the bed floor is at y = -180,
@@ -34,7 +36,7 @@
 const WINDOW = "M370,1022 L478,1022 L514,1126 L370,1126Z";
 
 /** A 1930s flatbed truck in brick and mustard, with a driver and an optional Lewis gun. */
-export const Truck: React.FC<TruckProps> = ({ x, y, scale = 1, facing = "right", bounce = 0, withGun = true, crew }) => {
+export const Truck: React.FC<TruckProps> = ({ x, y, scale = 1, facing = "right", bounce = 0, withGun = true, wheelPhase, crew }) => {
   const screen = useScreenScale(scale);
   const w = strokeFor(screen, Math.abs(scale));
   const off = offFor(screen, Math.abs(scale));
@@ -42,6 +44,8 @@
   const id = useFigureId("truck");
   const dir = facing === "left" ? -1 : 1;
   const b = Math.max(0, Math.min(1, bounce));
+  // Spoke rotation: one full turn per wheelPhase unit; without it, the old small bounce-driven turn.
+  const spin = wheelPhase === undefined ? b * 0.6 : (((wheelPhase % 1) + 1) % 1) * Math.PI * 2;
 
   const planks = [];
   for (let i = 0; i < 6; i++) planks.push(`M60,${1156 + i * 17} L352,${1156 + i * 17}`);
@@ -50,9 +54,11 @@
     <g key={key}>
       <circle cx={cx} cy={cy} r={90} fill={ink.outline} />
       <circle cx={cx} cy={cy} r={64} fill="none" stroke={ink.paper} strokeWidth={3} opacity={0.25} />
+      {/* tyre valve: makes a full rotation visible */}
+      <circle cx={cx + Math.cos(spin) * 70} cy={cy + Math.sin(spin) * 70} r={5} fill={ink.mustard} />
       <circle cx={cx} cy={cy} r={48} fill={ink.paper} stroke={ink.outline} strokeWidth={w} />
       {Array.from({ length: 8 }).map((_, i) => {
-        const a = (i / 8) * Math.PI * 2 + b * 0.6;
+        const a = (i / 8) * Math.PI * 2 + spin;
         return (
           <path
             key={i}
