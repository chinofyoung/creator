import { beforeEach, describe, expect, test } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { masterEpisode } from '@/lib/render/master';
import type { Runner } from '@/lib/render/proc';

const fx = (n: string) => fs.readFileSync(path.join(__dirname, '../fixtures/ffmpeg', n), 'utf8');
let finals: string[][];
let analyses: string[];

function makeRun(opts: { pass2: string; ebur: string[]; pass1?: string }): Runner {
  let eb = 0;
  return async (_cmd, args) => {
    const af = args[args.indexOf('-af') + 1];
    const ok = (stderr: string) => ({ code: 0, signal: null, stdout: '', stderr });
    if (af.startsWith('ebur128')) return ok(fx(opts.ebur[Math.min(eb++, opts.ebur.length - 1)]));
    if (af.includes('print_format=json')) {
      analyses.push(af);
      return ok(af.includes('measured_I') ? fx(opts.pass2) : fx(opts.pass1 ?? 'loudnorm-pass1.txt'));
    }
    finals.push(args);
    return ok('');
  };
}
beforeEach(() => { finals = []; analyses = []; renames.length = 0; removes.length = 0; });

const renames: [string, string][] = [];
const removes: string[] = [];
const fsOps = { rename: async (a: string, b: string) => { renames.push([a, b]); }, rm: async (p: string) => { removes.push(p); } };
const base = { input: 'raw.mp4', output: 'final.mp4', frames: 1906, fps: 30, fsOps };

describe('masterEpisode', () => {
  test('retargets to -13.0 when pass 2 is dynamic', async () => {
    const r = await masterEpisode({ ...base, run: makeRun({ pass2: 'loudnorm-pass2-dynamic.txt', ebur: ['ebur128-ok.txt'] }) });
    expect(r).toMatchObject({ ok: true, targetI: -13, limiter: 0.8, lufs: -13.6, dbtp: -1.2, attempts: 1 });
    expect(finals[0]).toContain('loudnorm=I=-13.0:TP=-1.8:LRA=11:measured_I=-21.40:measured_TP=-3.24:measured_LRA=4.50:measured_thresh=-31.87:offset=1.00,aresample=48000,alimiter=limit=0.8:level=disabled:attack=2:release=50');
    expect(finals[0].slice(-3)).toEqual(['-t', '63.5333', 'final.partial.mp4']);
    expect(renames).toEqual([['final.partial.mp4', 'final.mp4']]);
    expect(removes).toEqual([]);
    expect(finals[0]).not.toContain('+faststart');
    expect(analyses[0]).toBe('loudnorm=I=-14:TP=-1.8:LRA=11:print_format=json');
  });
  test('keeps I=-14.0 when pass 2 is linear', async () => {
    const r = await masterEpisode({ ...base, run: makeRun({ pass2: 'loudnorm-pass2-linear.txt', ebur: ['ebur128-ok.txt'] }) });
    expect(r).toMatchObject({ ok: true, targetI: -14 });
    expect(finals[0].join(' ')).toContain('loudnorm=I=-14.0:TP=-1.8:');
  });
  test('steps limiter 0.8 -> 0.76 when TP is -0.9', async () => {
    const r = await masterEpisode({ ...base, run: makeRun({ pass2: 'loudnorm-pass2-dynamic.txt', ebur: ['ebur128-hot.txt', 'ebur128-ok.txt'] }) });
    expect(r).toMatchObject({ ok: true, limiter: 0.76, attempts: 2 });
    expect(finals[1].join(' ')).toContain('alimiter=limit=0.76:');
  });
  test('starts at manifest limiterStart 0.72', async () => {
    const run = makeRun({ pass2: 'loudnorm-pass2-dynamic.txt', ebur: ['ebur128-hot.txt', 'ebur128-ok.txt'] });
    const r = await masterEpisode({ ...base, run, overrides: { limiterStart: 0.72 } });
    expect(finals[0].join(' ')).toContain('alimiter=limit=0.72:');
    expect(finals[1].join(' ')).toContain('alimiter=limit=0.68:');
    expect(r).toMatchObject({ ok: true, limiter: 0.68, attempts: 2 });
  });
  test('fails, never ok, when limiter steps run out', async () => {
    const r = await masterEpisode({ ...base, run: makeRun({ pass2: 'loudnorm-pass2-dynamic.txt', ebur: ['ebur128-hot.txt'] }) });
    expect(r.ok).toBe(false);
    expect(r).toMatchObject({ attempts: 6, last: { dbtp: -0.9 } });
    if (!r.ok) expect(r.reason).toMatch(/true peak/);
  });
  test('fails immediately when integrated is below -14.6', async () => {
    const r = await masterEpisode({ ...base, run: makeRun({ pass2: 'loudnorm-pass2-dynamic.txt', ebur: ['ebur128-quiet.txt'] }) });
    expect(r).toMatchObject({ ok: false, attempts: 1 });
    expect(finals).toHaveLength(1);
  });
  test('longform linear override', async () => {
    const run = makeRun({ pass2: 'loudnorm-pass2-linear.txt', ebur: ['ebur128-ok.txt'] });
    const r = await masterEpisode({ ...base, run, overrides: { mode: 'linear', targetI: -13.0, tp: -2.3, accept: [-14.5, -13.5], preview: 'phone480', faststart: true } });
    expect(r).toMatchObject({ ok: true, limiter: null, targetI: -13 });
    const af = finals[0][finals[0].indexOf('-af') + 1];
    expect(af).toMatch(/^loudnorm=I=-13\.0:TP=-2\.3:LRA=11:.*:linear=true,aresample=48000$/);
    expect(af).not.toContain('alimiter');
    expect(finals[0]).toContain('+faststart');
    expect(analyses).toHaveLength(1);
  });
  test('linear mode without targetI fails', async () => {
    const r = await masterEpisode({ ...base, run: makeRun({ pass2: 'loudnorm-pass2-linear.txt', ebur: ['ebur128-ok.txt'] }), overrides: { mode: 'linear' } });
    expect(r.ok).toBe(false);
  });
  test('ffmpeg failure is reported, not thrown', async () => {
    const run: Runner = async () => ({ code: 1, signal: null, stdout: '', stderr: 'boom' });
    const r = await masterEpisode({ ...base, run });
    expect(r).toMatchObject({ ok: false });
  });
  test('failure removes the temp file and never touches the existing output', async () => {
    const r = await masterEpisode({ ...base, run: makeRun({ pass2: 'loudnorm-pass2-dynamic.txt', ebur: ['ebur128-hot.txt'] }) });
    expect(r.ok).toBe(false);
    expect(renames).toEqual([]);
    expect(removes).toEqual(['final.partial.mp4']);
    expect(finals.every((a) => a[a.length - 1] === 'final.partial.mp4')).toBe(true);
  });
  test('real files: a good previous output survives a failed run, success replaces it', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'master-'));
    const out = path.join(dir, 'final.mp4');
    fs.writeFileSync(out, 'GOOD');
    const mk = (ebur: string): Runner => {
      const inner = makeRun({ pass2: 'loudnorm-pass2-dynamic.txt', ebur: [ebur] });
      return async (c, a) => {
        if (a.includes('copy')) fs.writeFileSync(a[a.length - 1], 'NEW');
        return inner(c, a);
      };
    };
    const { fsOps: _omit, ...plain } = base;
    void _omit;
    expect((await masterEpisode({ ...plain, output: out, run: mk('ebur128-hot.txt') })).ok).toBe(false);
    expect(fs.readFileSync(out, 'utf8')).toBe('GOOD');
    expect(fs.readdirSync(dir)).toEqual(['final.mp4']);
    expect((await masterEpisode({ ...plain, output: out, run: mk('ebur128-ok.txt') })).ok).toBe(true);
    expect(fs.readFileSync(out, 'utf8')).toBe('NEW');
    expect(fs.readdirSync(dir)).toEqual(['final.mp4']);
    fs.rmSync(dir, { recursive: true, force: true });
  });
  test('rejecting runner returns ok:false instead of throwing', async () => {
    const inner = makeRun({ pass2: 'loudnorm-pass2-dynamic.txt', ebur: ['ebur128-ok.txt'] });
    const final: Runner = async (c, a) => { if (a.includes('copy')) throw new Error('spawn ENOENT'); return inner(c, a); };
    const r = await masterEpisode({ ...base, run: final });
    expect(r).toMatchObject({ ok: false });
    if (!r.ok) expect(r.reason).toMatch(/spawn ENOENT/);
    const meas: Runner = async (c, a) => { if (a.some((x) => x.startsWith('ebur128'))) throw new Error('boom'); return inner(c, a); };
    const r2 = await masterEpisode({ ...base, run: meas });
    expect(r2.ok).toBe(false);
    const an: Runner = async () => { throw new Error('no ffmpeg'); };
    expect((await masterEpisode({ ...base, run: an })).ok).toBe(false);
  });
});
