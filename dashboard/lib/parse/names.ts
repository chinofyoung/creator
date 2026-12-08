export type SeasonKey = `s${number}` | 'longform';

export function parseSeasonFolder(name: string): number | 'longform' | null {
  const n = name.trim();
  if (/^longform$/i.test(n)) return 'longform';
  const m = /^season\s+(\d+)$/i.exec(n);
  return m ? Number(m[1]) : null;
}

export function parseEpisodeFolder(name: string, inLongform: boolean): { number: number; title: string } | null {
  const re = inLongform ? /^(\d+)\s*[-–—]\s*(.+)$/ : /^ep(\d+)\s*[-–—]\s*(.+)$/i;
  const m = re.exec(name.trim());
  if (!m) return null;
  const title = m[2].trim();
  return title ? { number: Number(m[1]), title } : null;
}

export function seasonKey(season: number | 'longform'): SeasonKey {
  return season === 'longform' ? 'longform' : `s${season}`;
}

export function episodeId(niche: string, season: number | 'longform', n: number): string {
  return `${niche}/${seasonKey(season)}/${String(n).padStart(2, '0')}`;
}

export function parseEpisodeId(id: string): { niche: string; season: number | 'longform'; number: number } | null {
  const m = /^([a-z0-9][a-z0-9-]*)\/(s\d+|longform)\/(\d{2,})$/.exec(id);
  if (!m) return null;
  const season = m[2] === 'longform' ? 'longform' : Number(m[2].slice(1));
  return { niche: m[1], season, number: Number(m[3]) };
}
