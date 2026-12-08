import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { validateConfig } from '../../lib/config';
import type { RunResult, Runner } from '../../lib/render/proc';
import type { Ctx, ManifestEntry } from '../../lib/types';

const FIXTURE = path.resolve(__dirname, '../../fixtures/repo');
export const fx = (n: string) => fs.readFileSync(path.resolve(__dirname, '../../fixtures/ffmpeg', n), 'utf8');

export const PROJECT = 'got-everything-covered/still-unsolved';
export const SU1 = 'output/Got Everything Covered/Still Unsolved/Season 1';
export const EP01_FOLDER = `${SU1}/Ep01 - The Mary Celeste`;
export const EP01_MP4 = `${EP01_FOLDER}/Ep01 - The Mary Celeste.mp4`;

/** Temp copy of fixtures/repo with a stub Remotion CLI (never executed) and an editable manifest. */
export async function makeRenderRoot(): Promise<{ root: string; ctx: Ctx; setEntries: (e: Partial<ManifestEntry>[]) => Promise<void> }> {
  const root = await fsp.mkdtemp(path.join(os.tmpdir(), 'render-'));
  await fsp.cp(FIXTURE, root, { recursive: true });
  const cli = path.join(root, 'node_modules/@remotion/cli/remotion-cli.js');
  await fsp.mkdir(path.dirname(cli), { recursive: true });
  await fsp.writeFile(cli, 'throw new Error("stub: tests must never execute the CLI")\n');
  const json = JSON.parse(await fsp.readFile(path.join(root, 'creator.config.json'), 'utf8'));
  const ctx: Ctx = { root, config: validateConfig(json) };
  const setEntries = async (entries: Partial<ManifestEntry>[]) => {
    const file = path.join(root, PROJECT, 'episodes.manifest.json');
    await fsp.writeFile(file, JSON.stringify({ version: 1, project: 'still-unsolved', episodes: entries }, null, 2));
  };
  return { root, ctx, setEntries };
}

export const ep01 = (over: Partial<ManifestEntry> = {}): Partial<ManifestEntry> => ({
  id: 'still-unsolved/s1/01', niche: 'still-unsolved', season: 1, number: 1, title: 'The Mary Celeste',
  composition: 'Ep01', entry: 'src/index.ts', rawOutput: 'out/ep01.mp4', deliveredFolder: EP01_FOLDER, ...over,
});

export interface FakeRunOpts {
  /** Called when the render "starts"; resolve the returned promise to finish it. */
  onRender?: (ctl: { pid: number; finish: (r?: Partial<RunResult>) => void }) => void;
  ebur?: string[];
  renderCode?: number;
  previewBytes?: number;
}

/** Fake Runner: render writes the raw file, ffprobe answers 20 frames @ 30 fps, ffmpeg writes outputs. */
export function fakeRunner(o: FakeRunOpts = {}) {
  const calls: { cmd: string; args: string[] }[] = [];
  let eb = 0;
  let nextPid = 900_001;
  const ok = (p: Partial<RunResult> = {}): RunResult => ({ code: 0, signal: null, stdout: '', stderr: '', ...p });
  const run: Runner = async (cmd, args, opts = {}) => {
    calls.push({ cmd, args });
    const pid = nextPid++;
    opts.onSpawn?.(pid);
    if (args[0]?.endsWith('remotion-cli.js')) {
      for (const l of ['Bundling 100%', 'Rendered 10/20, time remaining: 1s', 'Rendered 20/20, time remaining: 0s', 'Encoded 20/20']) {
        opts.onLine?.(l, 'stderr');
      }
      const finishWith = async (r: Partial<RunResult> = {}) => {
        const res = ok({ code: o.renderCode ?? 0, stderr: 'line a\nline b\n', ...r });
        if (res.code === 0) {
          const raw = path.resolve(opts.cwd!, args[4]);
          await fsp.mkdir(path.dirname(raw), { recursive: true });
          await fsp.writeFile(raw, 'RAW');
        }
        return res;
      };
      if (o.onRender) {
        return new Promise<RunResult>((resolve) => o.onRender!({ pid, finish: (r) => void finishWith(r).then(resolve) }));
      }
      return finishWith();
    }
    if (cmd === 'ffprobe') return ok({ stdout: JSON.stringify({ streams: [{ nb_frames: '20', r_frame_rate: '30/1' }] }) });
    const af = args.includes('-af') ? args[args.indexOf('-af') + 1] : '';
    if (af.startsWith('ebur128')) {
      const list = o.ebur ?? ['ebur128-ok.txt'];
      return ok({ stderr: fx(list[Math.min(eb++, list.length - 1)]) });
    }
    if (af.includes('print_format=json')) {
      return ok({ stderr: fx(af.includes('measured_I') ? 'loudnorm-pass2-dynamic.txt' : 'loudnorm-pass1.txt') });
    }
    const out = args[args.length - 1];
    const isPreview = args.includes('libx264');
    await fsp.writeFile(out, isPreview ? Buffer.alloc(o.previewBytes ?? 3) : 'FINAL');
    return ok();
  };
  return { run, calls };
}

/** sha-free snapshot of a folder: name → content. */
export async function snapshot(dir: string): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  for (const n of (await fsp.readdir(dir)).sort()) {
    const abs = path.join(dir, n);
    const st = await fsp.stat(abs);
    out[n] = st.isFile() ? `${st.size}:${st.mtimeMs}:${await fsp.readFile(abs, 'base64')}` : 'dir';
  }
  return out;
}
