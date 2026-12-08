export type ParsedCopy =
  | {
      ok: true;
      youtubeTitle: string;
      youtubeDescription: string;
      facebookText: string | null;
      alternateTitles: string[];
      tags: string | null;
      raw: string;
    }
  | { ok: false; raw: string };

const HEADER = /^=+\s*(YOUTUBE|FACEBOOK)\b[^=]*=+\s*$/i;
const YT_LABELS = new Set(['tags:', 'title:', 'alternate titles:']);

function sections(lines: string[]): { yt: string[] | null; fb: string[] | null } {
  const out: { yt: string[] | null; fb: string[] | null } = { yt: null, fb: null };
  let cur: 'yt' | 'fb' | null = null;
  for (const line of lines) {
    const m = HEADER.exec(line.trim());
    if (m) {
      cur = m[1].toUpperCase() === 'YOUTUBE' ? 'yt' : 'fb';
      if (!out[cur]) out[cur] = [];
      continue;
    }
    if (cur) out[cur]!.push(line);
  }
  return out;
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
  const { yt, fb } = sections(lines);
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
      if (YT_LABELS.has(t.toLowerCase()) || /^description:/i.test(t)) break;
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
      if (YT_LABELS.has(yt[i].trim().toLowerCase())) break;
      body.push(yt[i]);
    }
    youtubeDescription = body.join('\n').trim();
  }

  // Tags
  let tags: string | null = null;
  const gi = yt.findIndex((l) => l.trim().toLowerCase() === 'tags:');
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

  return { ok: true, youtubeTitle, youtubeDescription, facebookText, alternateTitles, tags, raw };
}
