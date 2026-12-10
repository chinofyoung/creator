// Upload planning in Philippine time (Asia/Manila, UTC+8, no DST). Pure and client-safe: type-only imports.
import type { Episode, NicheSchedule, NicheView, Platform, ShortKind, SlotKind, UploadSlot, Weekday } from './types';

export const SLOT_KINDS: readonly SlotKind[] = ['episode', 'short1', 'short2', 'short3'];
export const SHORT_KINDS: readonly ShortKind[] = ['short1', 'short2', 'short3'];
export const PLATFORMS: readonly Platform[] = ['youtube', 'facebook'];
export const WEEKDAYS: readonly Weekday[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;
/** PHT is a fixed UTC+8 with no daylight saving, so plain arithmetic is exact. */
const PHT_OFFSET = 8 * HOUR;

export const isSlotKind = (k: unknown): k is SlotKind => typeof k === 'string' && (SLOT_KINDS as readonly string[]).includes(k);
export const isShortKind = (k: unknown): k is ShortKind => typeof k === 'string' && (SHORT_KINDS as readonly string[]).includes(k);

/** The slot kinds a niche plans: the episode, plus each Short its cadence defines. */
export function nicheSlotKinds(n: { schedule?: NicheSchedule }): SlotKind[] {
  if (!n.schedule) return ['episode'];
  return SLOT_KINDS.filter((k) => n.schedule!.slots[k] !== undefined);
}

export function nichePlatforms(n: { platforms?: Platform[] }): Platform[] {
  return n.platforms && n.platforms.length ? [...n.platforms] : [...PLATFORMS];
}

const DEFAULT_LABEL: Record<SlotKind, string> = { episode: 'Episode', short1: 'Short 1', short2: 'Short 2', short3: 'Short 3' };
export const slotLabel = (kind: SlotKind, schedule?: NicheSchedule) => schedule?.slots[kind]?.label ?? DEFAULT_LABEL[kind];

const p2 = (n: number) => String(n).padStart(2, '0');

/** Milliseconds since the epoch → `YYYY-MM-DDTHH:MM:SS+08:00`. */
export function toPhtIso(ms: number): string {
  const d = new Date(ms + PHT_OFFSET);
  return `${d.getUTCFullYear()}-${p2(d.getUTCMonth() + 1)}-${p2(d.getUTCDate())}T${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}:${p2(d.getUTCSeconds())}+08:00`;
}

/** `YYYY-MM-DD` of the PHT calendar day containing `ms`. */
export function phtDayKey(ms: number): string {
  return toPhtIso(ms).slice(0, 10);
}

const phtDayIndex = (ms: number) => Math.floor((ms + PHT_OFFSET) / DAY);
/** Index of the Monday that starts the PHT week containing `ms`. */
function phtWeekIndex(ms: number): number {
  const day = phtDayIndex(ms);
  const sunday0 = (day + 4) % 7; // 1970-01-01 was a Thursday
  return day - ((sunday0 + 6) % 7);
}

/** Wall-clock fields to UTC ms when they form a real date and time; null otherwise. */
function wallToUtc(y: number, mo: number, d: number, h: number, mi: number, s: number): number | null {
  if (mo < 1 || mo > 12 || d < 1 || h > 23 || mi > 59 || s > 59) return null;
  const ms = Date.UTC(y, mo - 1, d, h, mi, s);
  const t = new Date(ms);
  if (t.getUTCFullYear() !== y || t.getUTCMonth() !== mo - 1 || t.getUTCDate() !== d) return null;
  return ms;
}

/** True for a real `YYYY-MM-DD` date. */
export function isValidYmd(v: unknown): v is string {
  if (typeof v !== 'string') return false;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  return !!m && wallToUtc(+m[1], +m[2], +m[3], 0, 0, 0) !== null;
}

/** `HH:MM` (24 h) → minutes after midnight, or null. */
export function parseHHMM(v: unknown): number | null {
  if (typeof v !== 'string') return null;
  const m = /^(\d{2}):(\d{2})$/.exec(v);
  if (!m || +m[1] > 23 || +m[2] > 59) return null;
  return +m[1] * 60 + +m[2];
}

/** Weekday (0 = Sunday) of a `YYYY-MM-DD` date. */
export const ymdWeekday = (ymd: string) => new Date(`${ymd}T00:00:00Z`).getUTCDay();

/**
 * Accepts an ISO 8601 date-time with an explicit offset (`Z` or `±HH:MM`) and returns the same instant
 * written in PHT (`…+08:00`). Anything else, including a time with no offset, gives null.
 */
export function normalizeIso(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?(Z|([+-])(\d{2}):(\d{2}))$/.exec(v);
  if (!m) return null;
  const wall = wallToUtc(+m[1], +m[2], +m[3], +m[4], +m[5], m[6] ? +m[6] : 0);
  if (wall === null) return null;
  let offset = 0;
  if (m[7] !== 'Z') {
    const oh = +m[9];
    const om = +m[10];
    if (oh > 14 || om > 59) return null;
    offset = (m[8] === '-' ? -1 : 1) * (oh * HOUR + om * MIN);
  }
  return toPhtIso(wall - offset);
}

/** A `<input type="datetime-local">` value, read as PHT wall time, → `…+08:00` ISO. Ignores the browser zone. */
export function localInputToIso(v: string): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(v);
  if (!m) return null;
  const wall = wallToUtc(+m[1], +m[2], +m[3], +m[4], +m[5], m[6] ? +m[6] : 0);
  return wall === null ? null : toPhtIso(wall - PHT_OFFSET);
}

/** Any offset ISO → the PHT wall time as a `datetime-local` value (`YYYY-MM-DDTHH:MM`). */
export function isoToLocalInput(iso: string): string {
  const n = normalizeIso(iso);
  return n ? n.slice(0, 16) : '';
}

let fmtPht: Intl.DateTimeFormat | null = null;
const parts = (f: Intl.DateTimeFormat, ms: number) => {
  const o: Record<string, string> = {};
  for (const p of f.formatToParts(ms)) o[p.type] = p.value;
  return o;
};

/** `Sat, Jan 9 · 9:00 PM PHT`, always in Asia/Manila. */
export function formatPht(iso: string): string {
  fmtPht ??= new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true });
  const o = parts(fmtPht, Date.parse(iso));
  return `${o.weekday}, ${o.month} ${o.day} · ${o.hour}:${o.minute} ${o.dayPeriod.toUpperCase()} PHT`;
}

export interface PlanInput {
  id: string;
  uploaded: { youtube: boolean; facebook: boolean };
  uploadedShorts: Partial<Record<ShortKind, boolean>>;
  /** Saved slots from status.json (validated or not: bad values are ignored). */
  schedule: Partial<Record<SlotKind, string>>;
}

/**
 * Builds every episode's upload slots. `episodes` must be in release order (season, then number).
 *
 * Episode slot: a saved time wins. Otherwise, with a cadence, it is suggested one week after the nearest
 * earlier episode with a saved time (as many weeks as episodes between), or from `startDate` when no
 * earlier episode has one. Shorts: a saved time wins; otherwise their weekday time, `dayOffset` days
 * after the episode's (saved or suggested) day.
 */
export function planNiche(o: { schedule?: NicheSchedule; platforms: Platform[]; episodes: PlanInput[] }): Map<string, UploadSlot[]> {
  const out = new Map<string, UploadSlot[]>();
  const kinds = nicheSlotKinds({ schedule: o.schedule });
  const sch = o.schedule;
  let anchor: { idx: number; ms: number } | null = null;
  if (sch?.startDate && isValidYmd(sch.startDate)) {
    const start = localInputToIso(`${sch.startDate}T${sch.slots.episode.time}`);
    if (start) anchor = { idx: 0, ms: Date.parse(start) };
  }
  o.episodes.forEach((ep, i) => {
    const slots: UploadSlot[] = [];
    let epMs: number | null = null;
    for (const kind of kinds) {
      const saved = normalizeIso(ep.schedule?.[kind]);
      let at: string | null = null;
      let source: UploadSlot['source'] = null;
      if (saved) {
        at = saved;
        source = 'scheduled';
      } else if (sch) {
        let ms: number | null = null;
        if (kind === 'episode') {
          if (anchor) ms = anchor.ms + (i - anchor.idx) * WEEK;
        } else if (epMs !== null) {
          const c = sch.slots[kind]!;
          const minutes = parseHHMM(c.time) ?? 0;
          ms = phtDayIndex(epMs) * DAY - PHT_OFFSET + c.dayOffset * DAY + minutes * MIN;
        }
        if (ms !== null) {
          at = toPhtIso(ms);
          source = 'suggested';
        }
      }
      if (kind === 'episode') {
        epMs = at ? Date.parse(at) : null;
        if (saved) anchor = { idx: i, ms: Date.parse(saved) };
      }
      slots.push({
        kind,
        label: slotLabel(kind, sch),
        at,
        source,
        platforms: [...o.platforms],
        uploaded: kind === 'episode' ? o.platforms.every((p) => ep.uploaded[p] === true) : ep.uploadedShorts?.[kind] === true,
      });
    }
    out.set(ep.id, slots);
  });
  return out;
}

export type SlotState = 'unscheduled' | 'suggested' | 'scheduled' | 'uploaded' | 'overdue';

/** Uploaded wins; then a time in the past is overdue; otherwise scheduled or suggested. */
export function slotState(slot: UploadSlot, now: number): SlotState {
  if (slot.uploaded) return 'uploaded';
  if (!slot.at) return 'unscheduled';
  if (Date.parse(slot.at) < now) return 'overdue';
  return slot.source === 'scheduled' ? 'scheduled' : 'suggested';
}

export interface ComingUpItem {
  ep: Episode;
  slot: UploadSlot;
  /** `today` / `week` (same Monday-to-Sunday week), both judged in PHT. */
  when: 'today' | 'week' | null;
}

/** The next `n` slots not yet uploaded, across the whole niche, soonest first; plus the overdue count. */
export function comingUp(niche: NicheView, now: number, n = 7): { items: ComingUpItem[]; overdue: number } {
  const all: (ComingUpItem & { t: number })[] = [];
  let overdue = 0;
  const today = phtDayKey(now);
  const week = phtWeekIndex(now);
  for (const s of niche.seasons) {
    for (const ep of s.episodes) {
      for (const slot of ep.plan ?? []) {
        if (!slot.at || slot.uploaded) continue;
        const t = Date.parse(slot.at);
        if (t < now) {
          overdue++;
          continue;
        }
        const when = phtDayKey(t) === today ? 'today' : phtWeekIndex(t) === week ? 'week' : null;
        all.push({ ep, slot, when, t });
      }
    }
  }
  all.sort((a, b) => a.t - b.t);
  return { items: all.slice(0, n).map(({ t: _t, ...rest }) => rest), overdue };
}
