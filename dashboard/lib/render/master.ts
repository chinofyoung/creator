import fs from 'node:fs/promises';
import path from 'node:path';
import type { MasteringOverrides } from '../types';
import type { Runner } from './proc';
import {
  analyzeArgs, ebur128Args, finalArgs, loudnormFilter, parseEbur128, parseLoudnormJson, trimSeconds,
} from './ffmpeg';

export const LIMITER_STEPS = [0.8, 0.76, 0.72, 0.68, 0.64, 0.6];

export type MasterResult =
  | { ok: true; lufs: number; dbtp: number; lra: number | null; targetI: number; limiter: number | null; attempts: number }
  | { ok: false; reason: string; attempts: number; last?: { lufs: number; dbtp: number } };

function limiterSteps(start: number): number[] {
  // The start value, then every LIMITER_STEPS value below it.
  return [start, ...LIMITER_STEPS.filter((s) => s < start - 1e-9)];
}

/** Encodes into a temp file beside `output`; only a passing result is renamed into place. */
export async function masterEpisode(o: Parameters<typeof masterInto>[0]): Promise<MasterResult> {
  const ops = o.fsOps ?? { rename: fs.rename, rm: (p: string) => fs.rm(p, { force: true }) };
  const ext = path.extname(o.output);
  const tmp = path.join(path.dirname(o.output), `${path.basename(o.output, ext)}.partial${ext}`);
  let r: MasterResult;
  try {
    r = await masterInto({ ...o, output: tmp });
  } catch (e) {
    r = { ok: false, reason: (e as Error).message, attempts: 0 };
  }
  if (r.ok) {
    try { await ops.rename(tmp, o.output); } catch (e) {
      await ops.rm(tmp).catch(() => {});
      return { ok: false, reason: `could not move mastered file into place: ${(e as Error).message}`, attempts: r.attempts };
    }
  } else {
    await ops.rm(tmp).catch(() => {});
  }
  return r;
}

async function masterInto(o: {
  input: string;
  output: string;
  frames: number;
  fps: number;
  overrides?: MasteringOverrides;
  run: Runner;
  ffmpeg?: string;
  fsOps?: { rename: (a: string, b: string) => Promise<void>; rm: (p: string) => Promise<void> };
}): Promise<MasterResult> {
  const ov = o.overrides ?? {};
  const ff = o.ffmpeg ?? 'ffmpeg';
  const accept = ov.accept ?? [-14.6, -13.5];
  const tp = ov.tp ?? -1.8;
  const TP = tp.toFixed(1);
  const trim = trimSeconds(o.frames, o.fps);
  const linear = ov.mode === 'linear';
  let attempts = 0;
  const fail = (reason: string, last?: { lufs: number; dbtp: number }): MasterResult => ({ ok: false, reason, attempts, ...(last ? { last } : {}) });

  const analyze = async (filter: string) => {
    const r = await o.run(ff, analyzeArgs(o.input, trim, filter));
    if (r.code !== 0) throw new Error(`ffmpeg analysis failed: ${r.stderr.trim().slice(-200)}`);
    return parseLoudnormJson(r.stderr);
  };

  let m;
  let targetI: number;
  try {
    const p1 = await analyze(loudnormFilter({ I: '-14', TP: '-1.8', json: true }));
    if (linear) {
      if (ov.targetI == null) return fail('linear mastering requires targetI');
      targetI = ov.targetI;
      m = p1;
    } else {
      m = p1;
      const p2 = await analyze(loudnormFilter({ I: '-14', TP: '-1.8', m: p1, json: true }));
      targetI = ov.targetI ?? (p2.normalization_type === 'dynamic' ? -13.0 : -14.0);
    }
  } catch (e) {
    return fail((e as Error).message);
  }

  const limiters: (number | null)[] = linear && ov.limiterStart == null ? [null] : limiterSteps(ov.limiterStart ?? 0.8);
  const base = loudnormFilter({ I: targetI.toFixed(1), TP, m, linear }) + ',aresample=48000';
  const faststart = ov.faststart ?? linear;
  let last: { lufs: number; dbtp: number } | undefined;
  let tooHot = false;

  for (const L of limiters) {
    attempts++;
    const audioFilter = L == null ? base : `${base},alimiter=limit=${String(L)}:level=disabled:attack=2:release=50`;
    let enc;
    try { enc = await o.run(ff, finalArgs({ input: o.input, output: o.output, trim, audioFilter, faststart })); }
    catch (e) { return fail(`ffmpeg final encode failed: ${(e as Error).message}`, last); }
    if (enc.code !== 0) return fail(`ffmpeg final encode failed: ${enc.stderr.trim().slice(-200)}`, last);
    let meas;
    try { meas = await o.run(ff, ebur128Args(o.output)); }
    catch (e) { return fail(`ffmpeg ebur128 measurement failed: ${(e as Error).message}`, last); }
    if (meas.code !== 0) return fail('ffmpeg ebur128 measurement failed', last);
    let r;
    try { r = parseEbur128(meas.stderr); } catch (e) { return fail((e as Error).message, last); }
    last = { lufs: r.lufs, dbtp: r.dbtp };
    if (r.lufs < accept[0]) return fail('integrated too low', last);
    if (r.dbtp <= -1.0 && r.lufs <= accept[1]) {
      return { ok: true, lufs: r.lufs, dbtp: r.dbtp, lra: r.lra, targetI, limiter: L, attempts };
    }
    tooHot = r.dbtp > -1.0;
  }
  return fail(tooHot ? 'true peak above -1.0 dBTP after limiter steps' : 'integrated too high', last);
}
