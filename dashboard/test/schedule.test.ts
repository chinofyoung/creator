import { afterEach, describe, expect, test } from 'vitest';
import {
  comingUp, formatPht, isoToLocalInput, localInputToIso, nicheSlotKinds, normalizeIso, phtDayKey, planNiche,
  slotState, toPhtIso, type PlanInput,
} from '@/lib/schedule';
import type { Episode, NicheSchedule, NicheView, UploadSlot } from '@/lib/types';

const BIBLE: NicheSchedule = {
  cadence: 'weekly',
  slots: {
    episode: { weekday: 'sat', time: '21:00', dayOffset: 0 },
    short1: { weekday: 'mon', time: '07:00', dayOffset: 2, label: 'Teaser Short' },
    short2: { weekday: 'wed', time: '07:00', dayOffset: 4, label: '"Pip Asks" Short' },
    short3: { weekday: 'fri', time: '07:00', dayOffset: 6, label: 'Memory Verse Short' },
  },
};

const input = (n: number, over: Partial<PlanInput> = {}): PlanInput => ({
  id: `bible-stories/s1/${String(n).padStart(2, '0')}`,
  uploaded: { youtube: false, facebook: false },
  uploadedShorts: {},
  schedule: {},
  ...over,
});

const origTZ = process.env.TZ;
afterEach(() => {
  if (origTZ === undefined) delete process.env.TZ;
  else process.env.TZ = origTZ;
});

describe('PHT formatting', () => {
  test('formats in Asia/Manila regardless of the machine zone', () => {
    process.env.TZ = 'America/Los_Angeles';
    expect(formatPht('2027-01-09T21:00:00+08:00')).toBe('Sat, Jan 9 · 9:00 PM PHT');
    // the same instant written in UTC still shows as PHT
    expect(formatPht('2027-01-09T13:00:00Z')).toBe('Sat, Jan 9 · 9:00 PM PHT');
    expect(formatPht('2027-01-11T07:00:00+08:00')).toBe('Mon, Jan 11 · 7:00 AM PHT');
  });
});

describe('datetime-local <-> +08:00 ISO', () => {
  test('round-trips independent of TZ', () => {
    for (const tz of ['UTC', 'America/Los_Angeles', 'Asia/Tokyo']) {
      process.env.TZ = tz;
      expect(localInputToIso('2027-01-09T21:00')).toBe('2027-01-09T21:00:00+08:00');
      expect(isoToLocalInput('2027-01-09T21:00:00+08:00')).toBe('2027-01-09T21:00');
      expect(isoToLocalInput('2027-01-09T13:00:00Z')).toBe('2027-01-09T21:00');
      expect(isoToLocalInput('2027-01-09T23:30:00-05:00')).toBe('2027-01-10T12:30');
    }
  });

  test('rejects malformed or impossible input', () => {
    for (const bad of ['', '2027-01-09', '2027-13-01T10:00', '2027-02-30T10:00', '2027-01-09T24:00', 'nope', '2027-01-09T21:00+08:00'])
      expect(localInputToIso(bad)).toBeNull();
    expect(localInputToIso('2027-01-09T21:00:30')).toBe('2027-01-09T21:00:30+08:00');
  });

  test('normalizeIso requires an explicit offset and normalizes to +08:00', () => {
    expect(normalizeIso('2027-01-09T21:00:00+08:00')).toBe('2027-01-09T21:00:00+08:00');
    expect(normalizeIso('2027-01-09T13:00Z')).toBe('2027-01-09T21:00:00+08:00');
    expect(normalizeIso('2027-01-09T08:00:00-05:00')).toBe('2027-01-09T21:00:00+08:00');
    for (const bad of ['2027-01-09T21:00:00', '2027-01-09', '2027-02-30T10:00:00+08:00', 'x', 5, null, '2027-01-09T21:00:00+25:00'])
      expect(normalizeIso(bad)).toBeNull();
  });

  test('toPhtIso and phtDayKey use PHT wall time', () => {
    process.env.TZ = 'America/Los_Angeles';
    expect(toPhtIso(Date.UTC(2027, 0, 9, 13))).toBe('2027-01-09T21:00:00+08:00');
    expect(phtDayKey(Date.UTC(2027, 0, 9, 17))).toBe('2027-01-10'); // 01:00 PHT next day
  });
});

describe('cadence suggestions', () => {
  test('Ep N lands on startDate + (N-1) weeks, Shorts Mon/Wed/Fri after it', () => {
    const plans = planNiche({ schedule: { ...BIBLE, startDate: '2027-01-09' }, platforms: ['youtube'], episodes: [1, 2, 3].map((n) => input(n)) });
    const ep3 = plans.get('bible-stories/s1/03')!;
    expect(ep3.map((s) => [s.kind, s.at, s.source])).toEqual([
      ['episode', '2027-01-23T21:00:00+08:00', 'suggested'],
      ['short1', '2027-01-25T07:00:00+08:00', 'suggested'],
      ['short2', '2027-01-27T07:00:00+08:00', 'suggested'],
      ['short3', '2027-01-29T07:00:00+08:00', 'suggested'],
    ]);
    expect(plans.get('bible-stories/s1/01')![0].at).toBe('2027-01-09T21:00:00+08:00');
    expect(ep3[0].platforms).toEqual(['youtube']);
    expect(ep3[1].label).toBe('Teaser Short');
  });

  test('no startDate and nothing set: unscheduled', () => {
    const plans = planNiche({ schedule: BIBLE, platforms: ['youtube'], episodes: [input(1), input(2)] });
    expect(plans.get('bible-stories/s1/01')!.every((s) => s.at === null && s.source === null)).toBe(true);
  });

  test('a date set on Ep01 seeds later episodes; an explicit date re-anchors the chain', () => {
    const plans = planNiche({
      schedule: BIBLE,
      platforms: ['youtube'],
      episodes: [
        input(1, { schedule: { episode: '2027-01-09T21:00:00+08:00' } }),
        input(2),
        input(3, { schedule: { episode: '2027-01-31T20:00:00+08:00', short2: '2027-02-03T09:00:00+08:00' } }),
        input(4),
      ],
    });
    expect(plans.get('bible-stories/s1/01')![0]).toMatchObject({ at: '2027-01-09T21:00:00+08:00', source: 'scheduled' });
    expect(plans.get('bible-stories/s1/02')![0]).toMatchObject({ at: '2027-01-16T21:00:00+08:00', source: 'suggested' });
    const e3 = plans.get('bible-stories/s1/03')!;
    expect(e3[0]).toMatchObject({ at: '2027-01-31T20:00:00+08:00', source: 'scheduled' });
    expect(e3[1]).toMatchObject({ at: '2027-02-02T07:00:00+08:00', source: 'suggested' });
    expect(e3[2]).toMatchObject({ at: '2027-02-03T09:00:00+08:00', source: 'scheduled' });
    expect(plans.get('bible-stories/s1/04')![0]).toMatchObject({ at: '2027-02-07T20:00:00+08:00', source: 'suggested' });
  });

  test('niches without a cadence get one manual episode slot on all their platforms', () => {
    const plans = planNiche({
      platforms: ['youtube', 'facebook'],
      episodes: [
        { id: 'x/s1/01', uploaded: { youtube: true, facebook: true }, uploadedShorts: {}, schedule: {} },
        { id: 'x/s1/02', uploaded: { youtube: true, facebook: false }, uploadedShorts: {}, schedule: { episode: '2027-01-01T10:00:00+08:00' } },
      ],
    });
    expect(plans.get('x/s1/01')).toEqual([{ kind: 'episode', label: 'Episode', at: null, source: null, platforms: ['youtube', 'facebook'], uploaded: true }]);
    expect(plans.get('x/s1/02')![0]).toMatchObject({ source: 'scheduled', uploaded: false });
    expect(nicheSlotKinds({})).toEqual(['episode']);
    expect(nicheSlotKinds({ schedule: BIBLE })).toEqual(['episode', 'short1', 'short2', 'short3']);
  });

  test('short uploaded flags come from uploadedShorts', () => {
    const plans = planNiche({ schedule: BIBLE, platforms: ['youtube'], episodes: [input(1, { uploaded: { youtube: true, facebook: false }, uploadedShorts: { short2: true } })] });
    expect(plans.get('bible-stories/s1/01')!.map((s) => s.uploaded)).toEqual([true, false, true, false]);
  });
});

describe('slot state', () => {
  const now = Date.parse('2027-01-10T12:00:00+08:00');
  const slot = (o: Partial<UploadSlot>): UploadSlot => ({ kind: 'episode', label: 'Episode', at: null, source: null, platforms: ['youtube'], uploaded: false, ...o });
  test('uploaded > overdue > scheduled / suggested > unscheduled', () => {
    expect(slotState(slot({}), now)).toBe('unscheduled');
    expect(slotState(slot({ uploaded: true }), now)).toBe('uploaded');
    expect(slotState(slot({ at: '2027-01-09T21:00:00+08:00', source: 'scheduled', uploaded: true }), now)).toBe('uploaded');
    expect(slotState(slot({ at: '2027-01-09T21:00:00+08:00', source: 'scheduled' }), now)).toBe('overdue');
    expect(slotState(slot({ at: '2027-01-09T21:00:00+08:00', source: 'suggested' }), now)).toBe('overdue');
    expect(slotState(slot({ at: '2027-01-16T21:00:00+08:00', source: 'scheduled' }), now)).toBe('scheduled');
    expect(slotState(slot({ at: '2027-01-16T21:00:00+08:00', source: 'suggested' }), now)).toBe('suggested');
  });
});

describe('coming up', () => {
  test('next slots in time order, flagged today / this week in PHT', () => {
    const mk = (n: number, plan: UploadSlot[]) => ({ id: `x/s1/0${n}`, title: `T${n}`, season: 's1', number: n, plan }) as unknown as Episode;
    const s = (kind: UploadSlot['kind'], at: string, uploaded = false): UploadSlot => ({ kind, label: kind, at, source: 'scheduled', platforms: ['youtube'], uploaded });
    const niche = {
      slug: 'x', seasons: [{ key: 's1', label: 'S1', episodes: [
        mk(1, [s('episode', '2027-01-09T21:00:00+08:00'), s('short1', '2027-01-11T07:00:00+08:00', true), s('short2', '2027-01-13T07:00:00+08:00')]),
        mk(2, [s('episode', '2027-01-16T21:00:00+08:00'), s('short1', '2027-01-18T07:00:00+08:00')]),
      ] }],
    } as unknown as NicheView;
    // Wed Jan 13 2027, 06:00 PHT (Tue 22:00 UTC)
    const now = Date.parse('2027-01-13T06:00:00+08:00');
    const r = comingUp(niche, now, 7);
    expect(r.items.map((i) => [i.ep.number, i.slot.kind, i.when])).toEqual([
      [1, 'short2', 'today'],
      [2, 'episode', 'week'],
      [2, 'short1', null],
    ]);
    expect(r.overdue).toBe(1); // Ep1 episode slot passed, not uploaded
    expect(comingUp(niche, now, 1).items).toHaveLength(1);
  });
});
