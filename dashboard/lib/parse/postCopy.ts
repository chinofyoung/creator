/** Title and description of one Short, from its `=== YOUTUBE SHORTS: SHORT N ===` section. */
export interface ShortCopy {
  title: string;
  description: string;
}
export type ShortCopyMap = Partial<Record<'short1' | 'short2' | 'short3', ShortCopy>>;

export type ParsedCopy =
  | {
      ok: true;
      youtubeTitle: string;
      youtubeDescription: string;
      facebookText: string | null;
      alternateTitles: string[];
      tags: string | null;
      /** Per-Short copy; absent when the file has no `SHORT N` sections. */
      shorts?: ShortCopyMap;
      raw: string;
    }
  | { ok: false; raw: string };

const HEADER = /^=+\s*(YOUTUBE|FACEBOOK)\b[^=]*=+\s*$/i;
// A numbered Short section: `=== YOUTUBE SHORTS: SHORT 2 ===`. (Unnumbered `=== YOUTUBE SHORTS ===` is the
// episode-level header used by Shorts-only niches and still counts as the YouTube section.)
const SHORT_HEADER = /^=+\s*YOUTUBE\s+SHORTS?\s*:\s*SHORT\s*(\d+)\s*=+\s*$/i;
const YT_LABELS = new Set(['title:', 'alternate titles:']);
/** `Tags:` or `Tags (14):`. */
const isTagsLabel = (l: string) => /^tags(\s*\(\d+\))?:$/i.test(l.trim());
const isYtLabel = (l: string) => YT_LABELS.has(l.trim().toLowerCase()) || isTagsLabel(l);

function sections(lines: string[]): { yt: string[] | null; fb: string[] | null; shorts: Map<number, string[]> } {
  const out: { yt: string[] | null; fb: string[] | null } = { yt: null, fb: null };
  const shorts = new Map<number, string[]>();
  let cur: 'yt' | 'fb' | number | null = null;
  for (const line of lines) {
    const sm = SHORT_HEADER.exec(line.trim());
    if (sm) {
      cur = Number(sm[1]);
      if (!shorts.has(cur)) shorts.set(cur, []);
      continue;
    }
    const m = HEADER.exec(line.trim());
    if (m) {
      cur = m[1].toUpperCase() === 'YOUTUBE' ? 'yt' : 'fb';
      if (!out[cur]) out[cur] = [];
      continue;
    }
    if (typeof cur === 'number') shorts.get(cur)!.push(line);
    else if (cur) out[cur]!.push(line);
  }
  return { ...out, shorts };
}

/** `Title:` (inline or on the next lines) and `Description:` (to the end of the section) of one Short. */
function parseShortSection(sec: string[]): ShortCopy | null {
  const ti = sec.findIndex((l) => /^title:/i.test(l.trim()));
  if (ti < 0) return null;
  let title = sec[ti].trim().slice('title:'.length).trim();
  if (!title) {
    const parts: string[] = [];
    for (let i = ti + 1; i < sec.length && sec[i].trim() !== ''; i++) parts.push(sec[i].trim());
    title = parts.join(' ');
  }
  if (!title) return null;
  const di = sec.findIndex((l, i) => i > ti && /^description:/i.test(l.trim()));
  let description = '';
  if (di >= 0) {
    const first = sec[di].trim().slice('description:'.length).trim();
    description = [...(first ? [first] : []), ...sec.slice(di + 1)].join('\n').trim();
  }
  return { title, description };
}

function findLabel(lines: string[], label: string, from = 0): number {
  const l = label.toLowerCase();
  for (let i = from; i < lines.length; i++) {
    if (lines[i].trim().toLowerCase().startsWith(l)) return i;
  }
  return -1;
}

function isHashtagLine(line: string): boolean {
  const toks = line.trim().split(/\s+/).filter(Boolean);
  return toks.length > 0 && toks.every((t) => t.startsWith('#'));
}

export function parsePostCopy(text: string): ParsedCopy {
  const raw = text;
  const lines = text.replace(/^﻿/, '').replace(/\r\n/g, '\n').split('\n');
  const { yt, fb, shorts: shortSecs } = sections(lines);
  if (!yt) return { ok: false, raw };

  // Title
  let youtubeTitle = '';
  const ti = yt.findIndex((l) => /^title:/i.test(l.trim()));
  if (ti >= 0) {
    const rest = yt[ti].trim().slice('title:'.length).trim();
    if (rest) youtubeTitle = rest;
    else {
      const parts: string[] = [];
      for (let i = ti + 1; i < yt.length && yt[i].trim() !== ''; i++) parts.push(yt[i].trim());
      youtubeTitle = parts.join(' ');
    }
  }
  if (!youtubeTitle) return { ok: false, raw };

  // Alternate titles
  const alternateTitles: string[] = [];
  const ai = yt.findIndex((l) => l.trim().toLowerCase() === 'alternate titles:');
  if (ai >= 0) {
    for (let i = ai + 1; i < yt.length; i++) {
      const t = yt[i].trim();
      if (t === '') {
        if (alternateTitles.length) break;
        continue;
      }
      if (isYtLabel(t) || /^description:/i.test(t)) break;
      alternateTitles.push(t.replace(/^\d+[.)]\s+/, ''));
    }
  }

  // Description
  let youtubeDescription = '';
  const di = yt.findIndex((l) => /^description:/i.test(l.trim()));
  if (di >= 0) {
    const first = yt[di].trim().slice('description:'.length).trim();
    const body: string[] = first ? [first] : [];
    for (let i = di + 1; i < yt.length; i++) {
      if (isYtLabel(yt[i])) break;
      body.push(yt[i]);
    }
    youtubeDescription = body.join('\n').trim();
  }

  // Tags
  let tags: string | null = null;
  const gi = yt.findIndex((l) => isTagsLabel(l));
  if (gi >= 0) {
    const t: string[] = [];
    for (let i = gi + 1; i < yt.length; i++) if (yt[i].trim() !== '') t.push(yt[i].trim());
    tags = t.length ? t.join('\n') : null;
  }

  // Facebook
  let facebookText: string | null = null;
  if (fb) {
    let body = fb;
    const pi = findLabel(fb, 'post text:');
    if (pi >= 0) {
      const rest = fb[pi].trim().slice('post text:'.length).trim();
      body = [...(rest ? [rest] : []), ...fb.slice(pi + 1)];
    }
    let last = -1;
    body.forEach((l, i) => {
      if (isHashtagLine(l)) last = i;
    });
    if (last >= 0) body = body.slice(0, last + 1);
    const out = body.join('\n').trim();
    facebookText = out || null;
  }

  const shorts: ShortCopyMap = {};
  for (const [n, sec] of shortSecs) {
    if (n < 1 || n > 3) continue;
    const c = parseShortSection(sec);
    if (c) shorts[`short${n}` as keyof ShortCopyMap] = c;
  }
  return {
    ok: true,
    youtubeTitle,
    youtubeDescription,
    facebookText,
    alternateTitles,
    tags,
    ...(Object.keys(shorts).length ? { shorts } : {}),
    raw,
  };
}
