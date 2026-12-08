import { expect, test } from 'vitest';
import { episodeId, parseEpisodeFolder, parseEpisodeId, parseSeasonFolder, seasonKey } from '@/lib/parse/names';

test('season folders', () => {
  expect(parseSeasonFolder('Season 1')).toBe(1);
  expect(parseSeasonFolder('season 12')).toBe(12);
  expect(parseSeasonFolder('Longform')).toBe('longform');
  for (const n of ['Channel Art', 'Cast and Voices', '.DS_Store']) expect(parseSeasonFolder(n)).toBeNull();
});

test('episode folders', () => {
  expect(parseEpisodeFolder('Ep06 - The Wow! Signal', false)).toEqual({ number: 6, title: 'The Wow! Signal' });
  expect(parseEpisodeFolder("Ep06 - Napoleon's Rabbit Attack", false)?.title).toBe("Napoleon's Rabbit Attack");
  expect(parseEpisodeFolder('Ep7 – En Dash', false)?.number).toBe(7);
  expect(parseEpisodeFolder('01 - Poyais', true)).toEqual({ number: 1, title: 'Poyais' });
  expect(parseEpisodeFolder('Archive.zip', false)).toBeNull();
  expect(parseEpisodeFolder('01 - Poyais', false)).toBeNull();
});

test('ids round-trip', () => {
  expect(episodeId('still-unsolved', 1, 7)).toBe('still-unsolved/s1/07');
  expect(episodeId('weird-history', 'longform', 2)).toBe('weird-history/longform/02');
  expect(seasonKey(3)).toBe('s3');
  expect(parseEpisodeId('still-unsolved/s1/07')).toEqual({ niche: 'still-unsolved', season: 1, number: 7 });
  expect(parseEpisodeId('weird-history/longform/02')).toEqual({ niche: 'weird-history', season: 'longform', number: 2 });
  for (const bad of ['../x/s1/01', 'a/s1', 'a/s1/1/2', 'A/s1/01']) expect(parseEpisodeId(bad)).toBeNull();
});
