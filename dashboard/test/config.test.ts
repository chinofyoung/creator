import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { ConfigError, loadConfig, validateConfig } from '@/lib/config';
import { dashboardDir, resolveRoot } from '@/lib/root';

const good = { slug: 'a', name: 'A', channel: 'C', tagline: '', glyph: '', contentFolder: 'x/y' };

afterEach(() => {
  delete process.env.CREATOR_CONFIG;
  delete process.env.CREATOR_ROOT;
});

test('default config has exactly the three niches in order', () => {
  expect(loadConfig().niches.map((n) => n.slug)).toEqual(['still-unsolved', 'weird-history', 'fern']);
});

test('every default niche is on the Got Everything Covered channel', () => {
  expect(loadConfig().niches.map((n) => n.channel)).toEqual(Array(3).fill('Got Everything Covered'));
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
