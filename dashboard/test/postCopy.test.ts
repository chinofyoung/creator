import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from 'vitest';
import { parsePostCopy, type ParsedCopy } from '@/lib/parse/postCopy';

const read = (f: string) => fs.readFileSync(path.join(__dirname, '../fixtures/copy', f), 'utf8');
type Ok = Extract<ParsedCopy, { ok: true }>;
const ok = (f: string) => {
  const c = parsePostCopy(read(f));
  expect(c.ok).toBe(true);
  return c as Ok;
};
const lastLine = (s: string) => s.split('\n').at(-1)!;

test('standard shorts copy', () => {
  const c = ok('shorts-standard.txt');
  expect(c.youtubeTitle).toBe('The Example Case Nobody Solved');
  expect(c.youtubeDescription.startsWith('A quiet town')).toBe(true);
  expect(lastLine(c.youtubeDescription)).toBe('#Shorts #Mystery #ColdCase');
  expect(lastLine(c.facebookText!)).toBe('#Mystery #ColdCase #Reels');
  expect(c.facebookText).not.toMatch(/Post text/);
  expect(c.alternateTitles).toEqual([]);
  expect(c.tags).toBeNull();
});

test('multi-line description keeps both lines', () => {
  const c = ok('shorts-multiline-desc.txt');
  expect(c.youtubeDescription).toContain('First line of the description.\nSecond line of the description.');
  expect(lastLine(c.youtubeDescription)).toBe('#Shorts #Mystery');
});

test('headerless + no Post text label -> facebookText is the whole FB body', () => {
  const c = ok('shorts-headerless.txt');
  expect(c.youtubeTitle).toBe('Headerless Title');
  expect(c.facebookText).toBe('Headerless Facebook body, no label.\n\n#Fern #Reels');
});

test('trailing junk after FB hashtags is cut', () => {
  const c = ok('shorts-trailing-junk.txt');
  expect(c.facebookText).not.toMatch(/All 10 episodes|https?:/);
  expect(lastLine(c.facebookText!).startsWith('#')).toBe(true);
});

test('longform: alternates, description keeps Chapters and hashtags, excludes Tags', () => {
  const c = ok('longform.txt');
  expect(c.alternateTitles).toEqual(['First Alternate Title', 'Second Alternate Title']);
  expect(c.youtubeDescription).toContain('Chapters:\n0:00');
  expect(c.youtubeDescription).toContain('#WeirdHistory');
  expect(c.youtubeDescription).not.toContain('Tags:');
  expect(c.tags).toBe('weird history, history, example, documentary');
  expect(c.facebookText).toContain('longform story');
});

test('crlf-bom.txt parses identically to shorts-standard.txt (minus raw)', () => {
  expect(read('crlf-bom.txt').charCodeAt(0)).toBe(0xfeff);
  expect(read('crlf-bom.txt')).toContain('\r\n');
  const { raw: _a, ...a } = ok('crlf-bom.txt');
  const { raw: _b, ...b } = ok('shorts-standard.txt');
  expect(a).toEqual(b);
});

test('inline Title: value', () => {
  expect((ok('inline-title.txt')).youtubeTitle).toBe('Inline Title Here');
});

test('garbage -> ok:false with raw preserved', () => {
  expect(parsePostCopy(read('garbage.txt'))).toEqual({ ok: false, raw: read('garbage.txt') });
});
