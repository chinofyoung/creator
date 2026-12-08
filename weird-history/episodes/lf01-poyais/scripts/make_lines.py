"""Build lines.json from SCRIPT.md (the fact-checked source of truth). Re-run after any SCRIPT.md edit."""
import json, os, re

EP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))

# caption -> TTS: numbers/years spelled out, abbreviations expanded for the voice.
TTS_SUBS = [
    ('1786', 'seventeen eighty-six'), ('1812', 'eighteen twelve'), ('1817', 'eighteen seventeen'),
    ('1820', 'eighteen twenty'), ('1821', 'eighteen twenty-one'), ('1822', 'eighteen twenty-two'),
    ('1825', 'eighteen twenty-five'), ('1826', 'eighteen twenty-six'), ('1838', 'eighteen thirty-eight'),
    ('1845', 'eighteen forty-five'), ('1837', 'eighteen thirty-seven'),
    ('St Joseph', 'Saint Joseph'), ('Cazique', 'Cacique'),  # Cacique: standard spelling, reads more reliably
]

CHAPTERS = {'C': None, '1': 'CHAPTER ONE · THE SOLDIER', '2': 'CHAPTER TWO · INVENTING A COUNTRY',
            '3': 'CHAPTER THREE · THE VOYAGE', '4': 'CHAPTER FOUR · AGAIN'}

SFX = [  # generated with ElevenLabs sound generation (reused ones are copied in gen_audio.py)
    {'name': 'seawaves', 'prompt': 'gentle sea waves lapping on a tropical beach, calm ambience, no music', 'duration': 15},
    {'name': 'rain', 'prompt': 'steady heavy tropical rain on canvas tents and leaves, dull and grey ambience, no thunder', 'duration': 15},
    {'name': 'jungle', 'prompt': 'humid tropical swamp jungle ambience, insects and distant birds, river nearby', 'duration': 15},
    {'name': 'ship', 'prompt': 'old wooden sailing ship creaking at sea, ropes and timber groaning, soft water', 'duration': 10},
    {'name': 'crowd', 'prompt': 'grand banquet hall murmur, polite conversation, cutlery and glasses clinking, 1820s dinner', 'duration': 10},
    {'name': 'press', 'prompt': 'old iron hand printing press, lever pull and heavy stamp, two impressions', 'duration': 4},
    {'name': 'splash', 'prompt': 'single person splashing into sea water at night', 'duration': 2},
]
REUSED = {'ep01': ['slam', 'stamp', 'whoosh', 'ding'], 'ep04': ['wind', 'gavel'], 'ep05': ['quill'],
          'ep08': ['coins'], 'ep09': ['pages'], 'ep06': ['carriage']}

MUSIC = [
    {'name': 'bed-wry', 'length_ms': 150000,
     'prompt': 'Instrumental only. Wry, light period chamber music in the style of the 1820s: string quartet with '
               'harpsichord, playful pizzicato, gently mischievous, understated, steady tempo, suitable as a quiet '
               'documentary underscore, loopable, no vocals, no drums.'},
    {'name': 'bed-sombre', 'length_ms': 60000,
     'prompt': 'Instrumental only. Sombre, slow solo cello and soft string ensemble, quiet and respectful, minor key, '
               'sparse, mournful but restrained documentary underscore, no percussion, no vocals.'},
    {'name': 'sting-short', 'length_ms': 3000,
     'prompt': 'Instrumental only. Very short period orchestral sting, about two and a half seconds: a quick bright '
               'strings and brass flourish resolving to a soft chord that decays naturally to silence, historical '
               'documentary title card, no vocals.'},
    {'name': 'sting', 'length_ms': 4000,
     'prompt': 'Instrumental only. Short period orchestral sting, a bright brass and strings flourish ending on a '
               'held chord, like a title card in a historical documentary, no vocals.'},
]


def main():
    text = open(f'{EP}/SCRIPT.md').read().split('### Cold open', 1)[1]  # skip the change table
    lines = []
    for m in re.finditer(r'^\| (C\.\d+|\d\.\d+[a-z]?) \| (.+?) \| (.+?) \|\s*$', text, re.M):
        bid, cap, vis = m.groups()
        tts = cap
        for a, b in TTS_SUBS:
            tts = tts.replace(a, b)
        assert not re.search(r'\d', tts), (bid, tts)
        lines.append({'id': bid, 'chapter': bid.split('.')[0], 'caption': cap, 'tts': tts, 'visual': vis})
    ids = [l['id'] for l in lines]
    assert len(ids) == len(set(ids)) == 6 + 8 + 20 + 18 + 15, len(ids)  # 56 original + 11 extension
    json.dump({'chapters': CHAPTERS, 'lines': lines, 'sfx': SFX, 'reusedSfx': REUSED, 'music': MUSIC},
              open(f'{EP}/lines.json', 'w'), indent=2, ensure_ascii=False)
    print(len(lines), 'lines;', sum(len(l['tts']) for l in lines), 'TTS chars')


if __name__ == '__main__':
    main()
