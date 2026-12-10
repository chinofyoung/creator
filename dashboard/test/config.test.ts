import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, test } from 'vitest';
import { ConfigError, loadConfig, validateConfig } from '@/lib/config';
import { dashboardDir, resolveRoot } from '@/lib/root';

const good = { slug: 'a', name: 'A', channel: 'C', tagline: '', glyph: '', contentFolder: 'x/y' };

afterEach(() => {
  delete process.env.CREATOR_CONFIG;
  delete process.env.CREATOR_ROOT;
});

test('default config has exactly the four niches in order', () => {
  expect(loadConfig().niches.map((n) => n.slug)).toEqual(['still-unsolved', 'weird-history', 'fern', 'bible-stories']);
});

test('default niches are on their channels (three Got Everything Covered, then Pip\'s Bible Stories)', () => {
  expect(loadConfig().niches.map((n) => n.channel)).toEqual([
    ...Array(3).fill('Got Everything Covered'),
    "Pip's Bible Stories",
  ]);
});

test('rejects absolute, drive-letter and parent-escaping contentFolder', () => {
  for (const bad of ['/Users/x', 'C:\\x', '../x', 'a/../../x'])
    expect(() => validateConfig({ niches: [{ ...good, contentFolder: bad }] })).toThrow(ConfigError);
});

test('rejects contentFolder or project that is empty or normalizes to .', () => {
  for (const bad of ['', '.', './', './.', '.\\'])
    expect(() => validateConfig({ niches: [{ ...good, contentFolder: bad }] })).toThrow(ConfigError);
  for (const bad of ['', '.', './'])
    expect(() => validateConfig({ niches: [{ ...good, project: bad }] })).toThrow(ConfigError);
});

test('rejects absolute or escaping project', () => {
  for (const bad of ['/abs', '../x'])
    expect(() => validateConfig({ niches: [{ ...good, project: bad }] })).toThrow(ConfigError);
});

test('rejects duplicate or non-kebab slugs', () => {
  expect(() => validateConfig({ niches: [{ ...good, slug: 'A B' }] })).toThrow(ConfigError);
  expect(() => validateConfig({ niches: [good, good] })).toThrow(ConfigError);
});

test('rejects missing, empty or non-string channel', () => {
  const { channel: _omit, ...noChannel } = good;
  for (const bad of [noChannel, { ...good, channel: '' }, { ...good, channel: '  ' }, { ...good, channel: 5 }])
    expect(() => validateConfig({ niches: [bad] })).toThrow(ConfigError);
});

test('CREATOR_CONFIG overrides the default', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cfg-'));
  fs.writeFileSync(path.join(dir, 'c.json'), JSON.stringify({ niches: [good] }));
  process.env.CREATOR_ROOT = dir;
  process.env.CREATOR_CONFIG = 'c.json';
  expect(loadConfig().niches.map((n) => n.slug)).toEqual(['a']);
  fs.rmSync(dir, { recursive: true });
});

test('resolveRoot honours CREATOR_ROOT, else parent of dashboard', () => {
  expect(resolveRoot()).toBe(path.resolve(dashboardDir(), '..'));
  process.env.CREATOR_ROOT = '/tmp/x';
  expect(resolveRoot()).toBe('/tmp/x');
});

test('bible-stories has a weekly YouTube-only cadence with three Shorts and no startDate; others have none', () => {
  const ns = loadConfig().niches;
  const b = ns.find((n) => n.slug === 'bible-stories')!;
  expect(b.platforms).toEqual(['youtube']);
  expect(b.schedule?.cadence).toBe('weekly');
  expect(b.schedule?.startDate).toBeUndefined();
  expect(b.schedule?.slots).toMatchObject({
    episode: { weekday: 'sat', time: '21:00', dayOffset: 0 },
    short1: { weekday: 'mon', time: '07:00', dayOffset: 2 },
    short2: { weekday: 'wed', time: '07:00', dayOffset: 4 },
    short3: { weekday: 'fri', time: '07:00', dayOffset: 6 },
  });
  for (const n of ns.filter((x) => x.slug !== 'bible-stories')) {
    expect(n.schedule).toBeUndefined();
    expect(n.platforms).toBeUndefined();
  }
});

test('validates schedule and platforms', () => {
  const slots = { episode: { weekday: 'sat', time: '21:00', dayOffset: 0 }, short1: { weekday: 'mon', time: '07:00', dayOffset: 2 } };
  const ok = { ...good, platforms: ['youtube'], schedule: { cadence: 'weekly', startDate: '2027-01-09', slots } };
  expect(validateConfig({ niches: [ok] }).niches[0].schedule?.startDate).toBe('2027-01-09');
  const bads: unknown[] = [
    { ...good, platforms: [] },
    { ...good, platforms: ['tiktok'] },
    { ...good, schedule: { cadence: 'daily', slots } },
    { ...good, schedule: { cadence: 'weekly', slots: { short1: slots.short1 } } }, // no episode slot
    { ...good, schedule: { cadence: 'weekly', slots: { ...slots, short4: slots.short1 } } }, // unknown kind
    { ...good, schedule: { cadence: 'weekly', slots: { ...slots, short1: { ...slots.short1, time: '7am' } } } },
    { ...good, schedule: { cadence: 'weekly', slots: { ...slots, short1: { ...slots.short1, weekday: 'tue' } } } }, // offset mismatch
    { ...good, schedule: { cadence: 'weekly', slots: { ...slots, episode: { ...slots.episode, dayOffset: 1 } } } },
    { ...good, schedule: { cadence: 'weekly', startDate: '2027-01-10', slots } }, // a Sunday, not the episode weekday
    { ...good, schedule: { cadence: 'weekly', startDate: '2027-02-30', slots } },
  ];
  for (const bad of bads) expect(() => validateConfig({ niches: [bad] }), JSON.stringify(bad)).toThrow(ConfigError);
});

describe('niche playlists', () => {
  const pl = { id: 'in-the-beginning', name: 'In the Beginning', description: 'Desc.', cover: 'output/x/cover.png' };
  const withPl = (playlists: unknown) => validateConfig({ niches: [{ ...good, playlists }] });

  test('optional; valid playlists pass through, cover optional', () => {
    expect(validateConfig({ niches: [good] }).niches[0].playlists).toBeUndefined();
    expect(withPl([pl, { id: 'b', name: 'B', description: 'd' }]).niches[0].playlists).toEqual([pl, { id: 'b', name: 'B', description: 'd' }]);
    expect(withPl([]).niches[0].playlists).toEqual([]);
  });

  test('rejects a non-array, bad shapes, bad ids, duplicate ids', () => {
    for (const bad of ['x', {}, [null], [{ ...pl, id: 'Bad Id' }], [{ ...pl, name: '' }], [{ ...pl, description: 3 }], [pl, pl]])
      expect(() => withPl(bad)).toThrow(ConfigError);
  });

  test('cover must be a relative image path inside the repo', () => {
    for (const bad of ['/etc/x.png', '../x.png', 'C:\\x.png', '', 'a/b.txt', 5])
      expect(() => withPl([{ ...pl, cover: bad }])).toThrow(ConfigError);
  });

  test('the default config has the In the Beginning playlist on bible-stories only', () => {
    const niches = loadConfig().niches;
    const bs = niches.find((n) => n.slug === 'bible-stories')!;
    expect(bs.playlists).toHaveLength(1);
    expect(bs.playlists![0]).toMatchObject({ id: 'in-the-beginning', name: 'In the Beginning', cover: "output/Pip's Bible Stories/Channel Art/playlist-in-the-beginning-1280x720.png" });
    expect(bs.playlists![0].description).toMatch(/^The very first Bible stories for kids, from the book of Genesis\./);
    expect(bs.playlists![0].description).toMatch(/aged about 4 to 8\.$/);
    expect(niches.filter((n) => n.slug !== 'bible-stories').every((n) => !n.playlists)).toBe(true);
  });
});
