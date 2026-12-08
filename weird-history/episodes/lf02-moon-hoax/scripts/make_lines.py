"""Build lines.json from SCRIPT.md (fact-checked source of truth). Re-run after any SCRIPT.md edit."""
import json, os, re

EP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))

ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
        'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
TENS = {2: 'twenty', 3: 'thirty', 4: 'forty', 5: 'fifty', 6: 'sixty', 7: 'seventy', 8: 'eighty', 9: 'ninety'}


def two(n):
    if n < 20:
        return ONES[n]
    return TENS[n // 10] + ('-' + ONES[n % 10] if n % 10 else '')


def year(y):
    hi, lo = divmod(y, 100)
    return two(hi) + ' ' + ('hundred' if lo == 0 else ('oh-' + ONES[lo] if lo < 10 else two(lo)))


def tts_text(cap):
    t = cap
    t = t.replace('1830s', 'eighteen thirties')
    t = t.replace('August 25th', 'August twenty-fifth')
    t = re.sub(r'\b(1[89]\d\d)\b', lambda m: year(int(m.group(1))), t)
    t = t.replace('Dr Andrew', 'Doctor Andrew')
    return t


CHAPTERS = {'C': None, '1': 'CHAPTER ONE · THE PENNY PAPER', '2': 'CHAPTER TWO · SIX ARTICLES',
            '3': 'CHAPTER THREE · EVERYONE BELIEVED IT', '4': 'CHAPTER FOUR · THE MAN BEHIND IT'}

SFX = [  # generated with ElevenLabs sound generation; reused ones are copied in gen_audio.py
    {'name': 'newsboys', 'prompt': 'distant street crowd of newsboys shouting wordlessly, indistinct excited voices '
     'echoing on a cobbled 1830s city street, hurried footsteps, no intelligible words, no music', 'duration': 8},
    {'name': 'crank', 'prompt': 'slow heavy brass telescope crank turning, geared mechanism ratcheting and creaking, '
     'wood and metal, steady', 'duration': 5},
    {'name': 'fire', 'prompt': 'sudden whoosh of fire igniting and crackling, flames roaring up then settling into a '
     'crackle, a burning building', 'duration': 5},
    {'name': 'night', 'prompt': 'quiet night ambience in a sleeping nineteenth-century city, crickets, a distant dog, '
     'soft breeze, no music', 'duration': 15},
    {'name': 'tavern', 'prompt': 'low murmur of an old tavern, indistinct conversation, glasses and tankards clinking, '
     'a crackling fireplace, no intelligible words, no music', 'duration': 10},
    {'name': 'wonder', 'prompt': 'soft magical celesta twinkle, a gentle rising glissando of tiny bells, wonder, '
     'one shimmering phrase that fades out', 'duration': 3},
]
REUSED = {'lf01': ['stamp', 'whoosh', 'crowd', 'press', 'pages', 'quill', 'slam', 'ding', 'seawaves', 'ship']}

MUSIC = [
    {'name': 'bed-parlour', 'length_ms': 150000,
     'prompt': 'Instrumental only. Wry, light 1830s parlour chamber music: pianoforte, plucked strings and a small '
               'string ensemble, gently mischievous and deadpan, understated steady tempo, playful pizzicato, quiet '
               'documentary underscore, loopable, no vocals, no drums.'},
    {'name': 'bed-wonder', 'length_ms': 90000,
     'prompt': 'Instrumental only. Dreamy sense of wonder: music box and celesta with soft sustained strings and '
               'harp, slow floating melody, shimmering and magical, gently mysterious like gazing at the Moon, '
               'loopable, no vocals, no drums.'},
    {'name': 'sting-short', 'length_ms': 3000,
     'prompt': 'Instrumental only. Very short period orchestral sting, about two and a half seconds: a quick bright '
               'strings and brass flourish resolving to a soft chord that decays naturally to silence, historical '
               'documentary title card, no vocals.'},
]


def main():
    text = open(f'{EP}/SCRIPT.md').read().split('### Cold open', 1)[1]
    lines = []
    for m in re.finditer(r'^\| (C\.\d+|\d\.\d+[a-z]?) \| (.+?) \| (.+?) \|\s*$', text, re.M):
        bid, cap, vis = m.groups()
        tts = tts_text(cap)
        assert not re.search(r'\d', tts), (bid, tts)
        lines.append({'id': bid, 'chapter': bid.split('.')[0], 'caption': cap, 'tts': tts, 'visual': vis})
    ids = [l['id'] for l in lines]
    assert len(ids) == len(set(ids)) == 62, len(ids)
    json.dump({'chapters': CHAPTERS, 'lines': lines, 'sfx': SFX, 'reusedSfx': REUSED, 'music': MUSIC},
              open(f'{EP}/lines.json', 'w'), indent=2, ensure_ascii=False)
    print(len(lines), 'lines;', sum(len(l['tts']) for l in lines), 'TTS chars')


if __name__ == '__main__':
    main()
