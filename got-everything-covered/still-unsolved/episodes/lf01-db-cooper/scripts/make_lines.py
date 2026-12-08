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
    if y == 2000:
        return 'two thousand'
    if 2000 < y < 2010:
        return 'two thousand ' + ONES[y - 2000]
    hi, lo = divmod(y, 100)
    return two(hi) + ' ' + ('hundred' if lo == 0 else ('oh-' + ONES[lo] if lo < 10 else two(lo)))


def tts_text(cap):
    t = cap
    t = t.replace('November 24th', 'November twenty-fourth')
    t = t.replace('Flight 305', 'Flight three-oh-five')
    t = t.replace('row 18', 'row eighteen')
    t = t.replace('. 200,000 dollars', '. Two hundred thousand dollars')
    t = t.replace('200,000 dollars', 'two hundred thousand dollars')
    t = t.replace('5,800 dollars', 'fifty-eight hundred dollars')
    t = t.replace('190,000 dollars', 'a hundred and ninety thousand dollars')
    t = t.replace('8:13', 'eight thirteen')
    t = t.replace('727', 'seven twenty-seven')
    t = t.replace('more than 800', 'more than eight hundred')
    t = t.replace('McCoy was 29', 'McCoy was twenty-nine')
    t = t.replace('after 45 years', 'after forty-five years')
    t = t.replace('1970s', 'nineteen seventies')
    t = t.replace('NORJAK', 'nor-jack')
    t = t.replace('D.B.', 'D. B.')
    t = re.sub(r'\bFBI\b', 'F.B.I.', t)
    t = re.sub(r'\b(19\d\d|20\d\d)\b', lambda m: year(int(m.group(1))), t)
    return t


CHAPTERS = {'C': None, '1': 'CHAPTER ONE · THE FLIGHT', '2': 'CHAPTER TWO · THE JUMP',
            '3': 'CHAPTER THREE · THE MANHUNT', '4': 'CHAPTER FOUR · THE MONEY', '5': 'CHAPTER FIVE · THE SUSPECTS'}

SFX = [  # generated with ElevenLabs sound generation; reused ones are copied in gen_audio.py
    {'name': 'cabinhum', 'fade': 0.4, 'duration': 22,
     'prompt': 'steady low jet airliner cabin hum, constant engine drone heard from inside a dim cabin, '
               'soft air vents, no voices, no music, seamless ambience'},
    {'name': 'jetwhine', 'fade': 0.4, 'duration': 15,
     'prompt': 'a jet engine whining and idling on a wet airport tarmac at night, steady turbine whine, '
               'distant and heavy, no voices, no music'},
    {'name': 'windroar', 'fade': 0.4, 'duration': 15,
     'prompt': 'heavy wind roar rushing past an open aircraft doorway in flight, turbulent howling air, '
               'rain hissing in the slipstream, no voices, no music'},
    {'name': 'thump', 'duration': 2,
     'prompt': 'a single muffled low thump and a short metallic shudder, like a jolt on an aircraft tail, '
               'heavy and dull, then silence'},
    {'name': 'lapping', 'fade': 0.4, 'duration': 18,
     'prompt': 'gentle river water lapping on a sandy shore, soft small waves, quiet winter riverbank, '
               'no voices, no music, seamless ambience'},
    {'name': 'helicopter', 'fade': 0.4, 'duration': 15,
     'prompt': 'a distant helicopter flying over a forest, rotor thump approaching and receding, '
               'no voices, no music'},
    {'name': 'phonering', 'duration': 5,
     'prompt': 'an old nineteen seventies rotary telephone ringing twice, bell ringer, then it stops, '
               'quiet room, no voices'},
]
REUSED = {'shared': ['stamp', 'pin', 'paper', 'typewriter', 'folder', 'endsting'],
          'ep05': ['cabin', 'rain', 'windrush'], 'ep10': ['shovel']}
DERIVED = [{'name': 'rainloop', 'src': 'rain', 'fade': 0.4}]

MUSIC = [
    {'name': 'bed-noir', 'length_ms': 180000,
     'prompt': 'Instrumental only. Low, slow noir jazz and ambient underscore for a late-night cold case: muted '
               'double bass, brushed drums barely there, soft Rhodes piano, a distant breathy muted trumpet, '
               'smoky and hushed, restrained, steady and unobtrusive, quiet documentary background, loopable, '
               'no vocals.'},
    {'name': 'bed-tension', 'length_ms': 90000,
     'prompt': 'Instrumental only. Slow building tension bed: low sustained drone, subtle pulsing bass, faint '
               'high strings and a ticking pulse, dark and suspenseful but restrained, quiet underscore for a '
               'documentary, loopable, no melody, no vocals, no drums fills.'},
    {'name': 'sting-short', 'length_ms': 3000,
     'prompt': 'Instrumental only. Very short noir sting, about two and a half seconds: a low muted trumpet and '
               'piano stab resolving to a dark soft chord that decays naturally to silence, crime documentary '
               'title card, no vocals.'},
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
    assert len(ids) == len(set(ids)) == 68, len(ids)
    json.dump({'chapters': CHAPTERS, 'lines': lines, 'sfx': SFX, 'reusedSfx': REUSED, 'derived': DERIVED,
               'music': MUSIC}, open(f'{EP}/lines.json', 'w'), indent=2, ensure_ascii=False)
    print(len(lines), 'lines;', sum(len(l['tts']) for l in lines), 'TTS chars')


if __name__ == '__main__':
    main()
