import type { CreatorConfig } from './lib/types';

const channel = 'Got Everything Covered';

const config: CreatorConfig = {
  niches: [
    {
      slug: 'still-unsolved',
      name: 'Still Unsolved',
      channel,
      tagline: 'Got Everything Covered · noir case-file Shorts',
      glyph: '🗂',
      contentFolder: 'output/Got Everything Covered/Still Unsolved',
      project: 'got-everything-covered/still-unsolved',
    },
    {
      slug: 'weird-history',
      name: 'Weird History',
      channel,
      tagline: 'Got Everything Covered · vintage poster Shorts',
      glyph: '📜',
      contentFolder: 'output/Got Everything Covered/Weird History',
      project: 'got-everything-covered/weird-history',
    },
    {
      slug: 'fern',
      name: 'Fern',
      channel,
      tagline: 'Got Everything Covered · everyday science explainers',
      glyph: '🧪',
      contentFolder: 'output/Got Everything Covered/Fern',
      project: 'got-everything-covered/fern',
    },
    {
      slug: 'bible-stories',
      name: "Pip's Bible Stories",
      channel: "Pip's Bible Stories",
      tagline: "Pip's Bible Stories · paper diorama Bible stories for kids",
      glyph: '🐦',
      contentFolder: "output/Pip's Bible Stories/Bible Stories",
      project: 'pips-bible-stories/bible-stories',
      platforms: ['youtube'],
      playlists: [
        {
          id: 'in-the-beginning',
          name: 'In the Beginning',
          description:
            'The very first Bible stories for kids, from the book of Genesis. See how God made the light, the sky, the land and seas, the sun, moon and stars, the fish, birds and animals, and people, and how it was all very good. Little Pip the sparrow asks the questions kids are wondering about, in a gentle paper world made for children aged about 4 to 8.',
          cover: "output/Pip's Bible Stories/Channel Art/playlist-in-the-beginning-1280x720.png",
        },
      ],
      // Weekly, in Philippine time. Sat 9 PM PHT is Saturday morning in the US; the three Shorts follow the
      // same week. startDate stays unset until Ep01 is delivered: pick the first date in the dashboard.
      schedule: {
        cadence: 'weekly',
        slots: {
          episode: { weekday: 'sat', time: '21:00', dayOffset: 0 },
          short1: { weekday: 'mon', time: '07:00', dayOffset: 2, label: 'Teaser Short' },
          short2: { weekday: 'wed', time: '07:00', dayOffset: 4, label: '"Pip Asks" Short' },
          short3: { weekday: 'fri', time: '07:00', dayOffset: 6, label: 'Memory Verse Short' },
        },
      },
    },
  ],
};

export default config;
