import math, os, sys, unittest
sys.path.insert(0, os.path.dirname(__file__))
from build_timeline import plan_beats

D = [2.0, 3.0, 4.0]

class T(unittest.TestCase):
    def test_frames_are_contiguous(self):
        b = plan_beats(D)['beats']
        for prev, cur in zip(b, b[1:]):
            self.assertEqual(cur['startFrame'], prev['startFrame'] + prev['durationInFrames'])
        self.assertEqual(b[0]['startFrame'], 0)

    def test_vo_fits_inside_beat(self):
        for b in plan_beats(D)['beats']:
            self.assertLessEqual(b['voStartFrame'] + math.ceil(b['voDurationSec'] * 30), b['startFrame'] + b['durationInFrames'])

    def test_end_card_is_three_seconds(self):
        p = plan_beats(D); e = p['endCard']; l = p['beats'][-1]
        self.assertEqual(e['durationInFrames'], 90)
        self.assertEqual(e['startFrame'], l['startFrame'] + l['durationInFrames'])

    def test_total_frames(self):
        p = plan_beats(D)
        self.assertEqual(p['totalFrames'], p['endCard']['startFrame'] + 90)

class ExtraGap(unittest.TestCase):
    def test_default_unchanged(self):
        self.assertEqual(plan_beats(D), plan_beats(D, extra_gaps=None))
        self.assertEqual(plan_beats(D), plan_beats(D, extra_gaps={}))

    def test_extra_gap_only_extends_that_beat(self):
        base = plan_beats(D); ext = plan_beats(D, extra_gaps={2: 0.6})
        self.assertEqual(ext['beats'][1]['durationInFrames'], math.ceil((3.0 + 0.35 + 0.6) * 30))
        self.assertEqual(ext['beats'][0], base['beats'][0])
        self.assertEqual(ext['beats'][2]['durationInFrames'], base['beats'][2]['durationInFrames'])
        self.assertEqual(ext['beats'][2]['startFrame'], base['beats'][2]['startFrame'] + ext['beats'][1]['durationInFrames'] - base['beats'][1]['durationInFrames'])
        self.assertEqual(ext['beats'][1]['voStartFrame'], base['beats'][1]['voStartFrame'])

class Trim(unittest.TestCase):
    def test_negative_extra_gap_trims_but_keeps_vo(self):
        p = plan_beats(D, gap=0.25, extra_gaps={2: -0.1})
        b = p['beats'][1]
        self.assertEqual(b['durationInFrames'], math.ceil((3.0 + 0.15) * 30))
        self.assertLessEqual(b['voStartFrame'] + math.ceil(b['voDurationSec'] * 30), b['startFrame'] + b['durationInFrames'])

    def test_trim_past_gap_is_refused(self):
        with self.assertRaises(ValueError):
            plan_beats(D, gap=0.25, extra_gaps={2: -0.3})


class Built(unittest.TestCase):
    """Checks the committed timeline.json: length cap, visual dwell after the last stamp, late stamps after the VO."""
    def setUp(self):
        import json
        self.tl = json.load(open(os.path.join(os.path.dirname(__file__), '..', 'timeline.json')))

    def test_total_within_66s(self):
        self.assertLessEqual(self.tl['totalFrames'], 1980)

    def test_last_stamp_has_visual_dwell(self):
        # stamp.wav is inaudible after ~3 f, so only the visual matters: >= 10 f on screen after impact
        for b in self.tl['beats']:
            end = b['startFrame'] + b['durationInFrames']
            stamps = [x['atFrame'] for x in b['sfx'] if x['file'].endswith('stamp.wav')]
            if stamps:
                self.assertGreaterEqual(end - max(stamps), 10, f"beat {b['n']} last stamp {max(stamps)}")

    # Audible phrase ends (frames from VO start, per-frame RMS > -45 dB), not wav durations (the wav has a decay tail).
    AUDIBLE_END = {1: 220, 5: 150, 9: 174, 10: 173, 11: 159}

    def test_stamps_just_after_audible_phrase_end(self):
        for b in self.tl['beats']:
            if b['n'] in self.AUDIBLE_END:
                end = b['voStartFrame'] + self.AUDIBLE_END[b['n']]
                last = [x['atFrame'] for x in b['sfx'] if x['file'].endswith('stamp.wav')][-1]
                self.assertTrue(end + 1 <= last <= end + 3, f"beat {b['n']} stamp {last} vs phrase end {end}")

    def test_unproven_1_after_first_phrase(self):
        b = [x for x in self.tl['beats'] if x['n'] == 9][0]
        st = [x['atFrame'] for x in b['sfx'] if x['file'].endswith('stamp.wav')]
        self.assertEqual(len(st), 2)
        self.assertTrue(b['voStartFrame'] + 62 + 1 <= st[0] <= b['voStartFrame'] + 62 + 3)

if __name__ == '__main__':
    unittest.main()
