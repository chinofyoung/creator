"""Episode loader shared by the pipeline scripts.

    ep = episode.load('ep01')          # id (-> P/episodes/ep01-*), folder name, or path to an episode folder
    ep.dir / ep.cfg / ep.pub / ep.epn / ep.channel / ep.root
    ep.audio_rel('sfx', 'paper-pop')   # -> 'channel/sfx/paper-pop.wav' (channel library) or '<public>/sfx/<name>.wav'

P = the Remotion project (bible-stories/), found relative to this file. Per-episode data lives in
<episode folder>/episode.json; channel-wide voice defaults and the channel audio library (SFX / music shared by
every episode, in public/channel/, prompts in channel.json "audio") live in scripts/channel.json."""
import glob
import json
import os
import sys

SCRIPTS = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(SCRIPTS)                      # = P (bible-stories/)
EPISODES = os.path.join(ROOT, 'episodes')


def channel():
    return json.load(open(os.path.join(SCRIPTS, 'channel.json')))


def resolve(arg):
    """Episode folder for `arg`: an existing folder holding episode.json, a folder name under episodes/,
    or an id such as 'ep01' (matches episodes/ep01-*)."""
    if os.path.isfile(os.path.join(arg, 'episode.json')):
        return os.path.abspath(arg)
    cand = os.path.join(EPISODES, arg)
    if os.path.isfile(os.path.join(cand, 'episode.json')):
        return cand
    hits = sorted(glob.glob(os.path.join(EPISODES, f'{arg}-*', 'episode.json')))
    if len(hits) == 1:
        return os.path.dirname(hits[0])
    raise SystemExit(f'cannot resolve episode {arg!r} ({"ambiguous" if hits else "no episode.json found"} under {EPISODES})')


class Episode:
    def __init__(self, folder):
        self.dir = folder
        self.cfg = json.load(open(os.path.join(folder, 'episode.json')))
        self.channel = channel()
        self.root = ROOT
        self.epn = self.cfg['id']
        self.public = self.cfg.get('public', self.epn)      # subdir of public/ and prefix of audio paths
        self.pub = os.path.join(ROOT, 'public', self.public)
        self.fps = self.channel['fps']
        self.state = os.path.join(folder, 'audio-state')    # per-episode generated audio state (raw TTS, status)
        lib = self.channel.get('audio', {})
        self.channel_public = lib.get('public', 'channel')  # public/ subdir of the channel audio library
        self.channel_pub = os.path.join(ROOT, 'public', self.channel_public)
        self.channel_state = os.path.join(ROOT, 'audio-state')  # channel library state (raw SFX, music-status.json)

    def path(self, *p):
        return os.path.join(self.dir, *p)

    def path_pub(self, *p):
        return os.path.join(self.pub, *p)

    def audio_rel(self, kind, name):
        """Public-relative file of an SFX ('sfx', .wav) or music ('music', .mp3) name: the episode's own file when
        episode.json audio.<kind> lists the name, else the channel library's when channel.json audio.<kind> does,
        else the episode's folder."""
        ext = {'sfx': '.wav', 'music': '.mp3'}[kind]
        own = {x['name'] for x in self.cfg.get('audio', {}).get(kind, [])}
        lib = {x['name'] for x in self.channel.get('audio', {}).get(kind, [])}
        base = self.channel_public if name in lib and name not in own else self.public
        return f'{base}/{kind}/{name}{ext}'

    def audio_path(self, kind, name):
        return os.path.join(ROOT, 'public', self.audio_rel(kind, name))


def load(arg):
    return Episode(resolve(arg))


def split_episode_arg(argv):
    """argv[0] is the episode; returns (Episode, rest)."""
    if not argv:
        sys.exit('usage: <script> <episode id or folder> ...')
    return load(argv[0]), argv[1:]
