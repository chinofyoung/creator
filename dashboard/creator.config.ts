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
  ],
};

export default config;
